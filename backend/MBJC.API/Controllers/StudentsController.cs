using MBJC.API.DTOs;
using MBJC.API.Models;
using MBJC.API.Services;
using Microsoft.AspNetCore.Mvc;

namespace MBJC.API.Controllers;

[ApiController]
[Route("api/[controller]")]
public class StudentsController : ControllerBase
{
    private readonly IDataRepository _repo;
    private readonly FirebaseService _firebaseService;

    public StudentsController(IDataRepository repo, FirebaseService firebaseService)
    {
        _repo = repo;
        _firebaseService = firebaseService;
    }

    [HttpGet]
    public IActionResult GetAll([FromQuery] string? className, [FromQuery] string? stream, [FromQuery] string? search)
    {
        var list = _repo.GetAllStudents(className, stream, search);
        return Ok(list);
    }

    [HttpGet("{id}")]
    public IActionResult GetById(string id)
    {
        var student = _repo.GetStudentById(id);
        if (student == null) return NotFound(new { message = $"Student with ID {id} not found." });
        return Ok(student);
    }

    [HttpPost]
    public async Task<IActionResult> Create([FromBody] CreateStudentRequest req)
    {
        if (string.IsNullOrWhiteSpace(req.SixDigitId) || string.IsNullOrWhiteSpace(req.FullName))
        {
            return BadRequest(new { message = "Six-digit ID and Full Name are mandatory." });
        }

        try
        {
            var created = _repo.CreateStudent(req);

            // Sync to live Firebase Auth & Cloud Firestore if connected
            if (_firebaseService.IsInitialized)
            {
                var user = _repo.GetUserBySixDigitId(created.SixDigitId);
                if (user != null)
                {
                    var pwd = string.IsNullOrWhiteSpace(req.InitialPassword) ? "Student@123" : req.InitialPassword;
                    await _firebaseService.SyncStudentToFirebaseAsync(created, user, pwd);
                }
            }

            return CreatedAtAction(nameof(GetById), new { id = created.SixDigitId }, created);
        }
        catch (InvalidOperationException ex)
        {
            return Conflict(new { message = ex.Message });
        }
    }

    [HttpPut("{id}")]
    public IActionResult Update(string id, [FromBody] Student student)
    {
        student.SixDigitId = id;
        var updated = _repo.UpdateStudent(student);
        if (updated == null) return NotFound(new { message = "Student not found." });
        return Ok(updated);
    }

    [HttpDelete("{id}")]
    public async Task<IActionResult> Deactivate(string id)
    {
        bool success = _repo.DeactivateStudent(id);
        if (!success) return NotFound(new { message = "Student not found." });

        if (_firebaseService.IsInitialized)
        {
            await _firebaseService.DeleteStudentFromFirebaseAsync(id);
        }

        return Ok(new { success = true, message = $"Student {id} deactivated successfully." });
    }

    [HttpPut("{id}/personal")]
    public IActionResult UpdatePersonal(string id, [FromBody] UpdateStudentProfileRequest req)
    {
        bool success = _repo.UpdateStudentPersonalDetails(id, req);
        if (!success) return NotFound(new { message = "Student not found." });
        return Ok(new { message = "Personal contact information updated successfully." });
    }

    [HttpPost("{id}/reset-password")]
    public async Task<IActionResult> ResetPassword(string id, [FromBody] string? newPassword)
    {
        string pwd = string.IsNullOrWhiteSpace(newPassword) ? "Student@123" : newPassword;
        bool success = _repo.ResetPassword(id, pwd);
        if (!success) return NotFound(new { message = "Student not found." });

        if (_firebaseService.IsInitialized)
        {
            await _firebaseService.UpdatePasswordInFirebaseAsync(id, UserRoles.Student, pwd, true);
        }

        return Ok(new { message = $"Password reset to '{pwd}'. User will be prompted to change password upon next login." });
    }
}
