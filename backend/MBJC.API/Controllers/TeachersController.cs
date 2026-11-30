using MBJC.API.DTOs;
using MBJC.API.Models;
using MBJC.API.Services;
using Microsoft.AspNetCore.Mvc;

namespace MBJC.API.Controllers;

[ApiController]
[Route("api/[controller]")]
public class TeachersController : ControllerBase
{
    private readonly IDataRepository _repo;
    private readonly FirebaseService _firebaseService;

    public TeachersController(IDataRepository repo, FirebaseService firebaseService)
    {
        _repo = repo;
        _firebaseService = firebaseService;
    }

    [HttpGet]
    public IActionResult GetAll()
    {
        return Ok(_repo.GetAllTeachers());
    }

    [HttpGet("{id}")]
    public IActionResult GetById(string id)
    {
        var teacher = _repo.GetTeacherById(id);
        if (teacher == null) return NotFound(new { message = $"Teacher with ID {id} not found." });
        return Ok(teacher);
    }

    [HttpPost]
    public async Task<IActionResult> Create([FromBody] CreateTeacherRequest req)
    {
        if (string.IsNullOrWhiteSpace(req.SixDigitId) || string.IsNullOrWhiteSpace(req.FullName))
        {
            return BadRequest(new { message = "Six-digit ID and Full Name are mandatory." });
        }

        try
        {
            var created = _repo.CreateTeacher(req);

            // Sync to live Firebase Auth & Cloud Firestore if connected
            if (_firebaseService.IsInitialized)
            {
                var user = _repo.GetUserBySixDigitId(created.SixDigitId);
                if (user != null)
                {
                    var pwd = string.IsNullOrWhiteSpace(req.InitialPassword) ? "Teacher@123" : req.InitialPassword;
                    await _firebaseService.SyncTeacherToFirebaseAsync(created, user, pwd);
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
    public IActionResult Update(string id, [FromBody] Teacher teacher)
    {
        teacher.SixDigitId = id;
        var updated = _repo.UpdateTeacher(teacher);
        if (updated == null) return NotFound(new { message = "Teacher not found." });
        return Ok(updated);
    }

    [HttpDelete("{id}")]
    public IActionResult Deactivate(string id)
    {
        bool success = _repo.DeactivateTeacher(id);
        if (!success) return NotFound(new { message = "Teacher not found." });
        return Ok(new { message = "Teacher status toggled successfully." });
    }

    [HttpPost("{id}/reset-password")]
    public IActionResult ResetPassword(string id, [FromBody] string? newPassword)
    {
        string pwd = string.IsNullOrWhiteSpace(newPassword) ? "Teacher@123" : newPassword;
        bool success = _repo.ResetPassword(id, pwd);
        if (!success) return NotFound(new { message = "Teacher not found." });
        return Ok(new { message = $"Teacher password reset to '{pwd}'." });
    }
}
