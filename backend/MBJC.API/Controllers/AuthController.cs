using MBJC.API.DTOs;
using MBJC.API.Models;
using MBJC.API.Services;
using Microsoft.AspNetCore.Mvc;

namespace MBJC.API.Controllers;

[ApiController]
[Route("api/[controller]")]
public class AuthController : ControllerBase
{
    private readonly IDataRepository _repo;
    private readonly FirebaseService _firebaseService;

    public AuthController(IDataRepository repo, FirebaseService firebaseService)
    {
        _repo = repo;
        _firebaseService = firebaseService;
    }

    [HttpPost("login")]
    public async Task<IActionResult> Login([FromBody] LoginRequest req)
    {
        if (string.IsNullOrWhiteSpace(req.SixDigitId) || string.IsNullOrWhiteSpace(req.Password))
        {
            return BadRequest(new LoginResponse { Success = false, Message = "Please provide both 6-digit ID and password." });
        }

        var user = _repo.GetUserBySixDigitId(req.SixDigitId);
        if (user == null)
        {
            return Unauthorized(new LoginResponse { Success = false, Message = "Invalid 6-digit ID or account not found." });
        }

        if (!user.IsActive)
        {
            return Unauthorized(new LoginResponse { Success = false, Message = "This account is inactive. Please contact the Principal's office." });
        }

        // Validate password
        if (!_repo.ValidateUserPassword(req.SixDigitId, req.Password))
        {
            return Unauthorized(new LoginResponse { Success = false, Message = "Incorrect password. Please verify and try again." });
        }

        // Validate role matches
        if (!string.IsNullOrWhiteSpace(req.SelectedRole) &&
            !user.Role.Equals(req.SelectedRole, StringComparison.OrdinalIgnoreCase))
        {
            return BadRequest(new LoginResponse
            {
                Success = false,
                Message = $"Role mismatch: Account {req.SixDigitId} is registered as '{user.Role}', not '{req.SelectedRole}'."
            });
        }

        // Generate session token
        var token = $"MBJC-TOKEN-{user.Role.ToUpper()}-{user.SixDigitId}-{Guid.NewGuid():N}";

        // Generate official Firebase Custom Token if connected
        string? firebaseCustomToken = null;
        string? firebaseUid = null;
        if (_firebaseService.IsInitialized)
        {
            firebaseCustomToken = await _firebaseService.CreateCustomTokenAsync(user.SixDigitId, user.Role, user.MustChangePassword);
            firebaseUid = $"mbjc_{user.Role.ToLower()}_{user.SixDigitId}";
        }

        object? profile = null;
        if (user.Role == UserRoles.Student)
            profile = _repo.GetStudentById(user.SixDigitId);
        else if (user.Role == UserRoles.Teacher)
            profile = _repo.GetTeacherById(user.SixDigitId);

        return Ok(new LoginResponse
        {
            Success = true,
            Message = "Login successful.",
            Token = token,
            FirebaseCustomToken = firebaseCustomToken,
            FirebaseUid = firebaseUid,
            User = user,
            Profile = profile,
            MustChangePassword = user.MustChangePassword
        });
    }

    [HttpPost("change-password")]
    public async Task<IActionResult> ChangePassword([FromBody] ChangePasswordRequest req)
    {
        if (string.IsNullOrWhiteSpace(req.SixDigitId) || string.IsNullOrWhiteSpace(req.NewPassword))
        {
            return BadRequest(new { success = false, message = "New password cannot be empty." });
        }

        if (req.NewPassword != req.ConfirmPassword)
        {
            return BadRequest(new { success = false, message = "New password and confirm password do not match." });
        }

        var user = _repo.GetUserBySixDigitId(req.SixDigitId);
        if (user == null)
        {
            return NotFound(new { success = false, message = "User not found." });
        }

        // If user already had a password, verify current password unless mustChangePassword was forced
        if (!user.MustChangePassword && !_repo.ValidateUserPassword(req.SixDigitId, req.CurrentPassword))
        {
            return BadRequest(new { success = false, message = "Current password is incorrect." });
        }

        bool updated = _repo.ChangePassword(req.SixDigitId, req.NewPassword);
        if (!updated)
        {
            return StatusCode(500, new { success = false, message = "Could not update password." });
        }

        // Sync password update to Firebase Auth & Firestore
        if (_firebaseService.IsInitialized)
        {
            await _firebaseService.UpdatePasswordInFirebaseAsync(req.SixDigitId, user.Role, req.NewPassword, false);
        }

        return Ok(new { success = true, message = "Password updated successfully. You can now access your dashboard." });
    }

    [HttpPost("reset-password")]
    public async Task<IActionResult> ResetPassword([FromBody] ChangePasswordRequest req)
    {
        if (string.IsNullOrWhiteSpace(req.SixDigitId) || string.IsNullOrWhiteSpace(req.NewPassword))
        {
            return BadRequest(new { success = false, message = "New password cannot be empty." });
        }

        var user = _repo.GetUserBySixDigitId(req.SixDigitId);
        if (user == null) return NotFound(new { success = false, message = "User not found." });

        bool updated = _repo.ResetPassword(req.SixDigitId, req.NewPassword);
        if (!updated) return StatusCode(500, new { success = false, message = "Failed to reset password." });

        if (_firebaseService.IsInitialized)
        {
            await _firebaseService.UpdatePasswordInFirebaseAsync(req.SixDigitId, user.Role, req.NewPassword, true);
        }

        return Ok(new { success = true, message = $"Password for {req.SixDigitId} has been reset." });
    }

    [HttpGet("me/{sixDigitId}")]
    public IActionResult GetCurrentUser(string sixDigitId)
    {
        var user = _repo.GetUserBySixDigitId(sixDigitId);
        if (user == null) return NotFound(new { message = "User not found." });

        object? profile = null;
        if (user.Role == UserRoles.Student) profile = _repo.GetStudentById(sixDigitId);
        if (user.Role == UserRoles.Teacher) profile = _repo.GetTeacherById(sixDigitId);

        return Ok(new { user, profile });
    }
}
