using MBJC.API.Models;
using MBJC.API.Services;
using Microsoft.AspNetCore.Mvc;

namespace MBJC.API.Controllers;

[ApiController]
[Route("api/[controller]")]
public class DashboardController : ControllerBase
{
    private readonly IDataRepository _repo;

    public DashboardController(IDataRepository repo)
    {
        _repo = repo;
    }

    [HttpGet("admin")]
    public IActionResult GetAdminDashboard()
    {
        var summary = _repo.GetAdminDashboardSummary();
        return Ok(summary);
    }

    [HttpGet("teacher/{teacherId}")]
    public IActionResult GetTeacherDashboard(string teacherId)
    {
        var summary = _repo.GetTeacherDashboardSummary(teacherId);
        return Ok(summary);
    }

    [HttpGet("student/{studentId}")]
    public IActionResult GetStudentDashboard(string studentId)
    {
        var summary = _repo.GetStudentDashboardSummary(studentId);
        return Ok(summary);
    }
}

[ApiController]
[Route("api/[controller]")]
public class ClassesController : ControllerBase
{
    private readonly IDataRepository _repo;

    public ClassesController(IDataRepository repo)
    {
        _repo = repo;
    }

    [HttpGet("subjects")]
    public IActionResult GetSubjects([FromQuery] string? className, [FromQuery] string? stream)
    {
        var subjects = _repo.GetAllSubjects(className, stream);
        return Ok(subjects);
    }

    [HttpPost("subjects")]
    public IActionResult CreateSubject([FromBody] Subject subject)
    {
        if (string.IsNullOrWhiteSpace(subject.Code) || string.IsNullOrWhiteSpace(subject.Name))
        {
            return BadRequest(new { message = "Subject code and name are required." });
        }

        var created = _repo.CreateSubject(subject);
        return Ok(created);
    }

    [HttpGet("structure")]
    public IActionResult GetClassStructure()
    {
        return Ok(new
        {
            AcademicYear = "2026-2027",
            Board = "Maharashtra State Board of Secondary and Higher Secondary Education (MSBSHSE)",
            Classes = new[] { "Class XI", "Class XII" },
            Streams = new[] { "Science", "Commerce", "Arts" },
            Divisions = new[] { "A", "B", "C" }
        });
    }
}
