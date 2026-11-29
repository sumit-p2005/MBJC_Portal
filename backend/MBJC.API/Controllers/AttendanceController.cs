using MBJC.API.DTOs;
using MBJC.API.Services;
using Microsoft.AspNetCore.Mvc;

namespace MBJC.API.Controllers;

[ApiController]
[Route("api/[controller]")]
public class AttendanceController : ControllerBase
{
    private readonly IDataRepository _repo;

    public AttendanceController(IDataRepository repo)
    {
        _repo = repo;
    }

    [HttpGet]
    public IActionResult GetRecords([FromQuery] string? className, [FromQuery] string? stream, [FromQuery] string? date)
    {
        var records = _repo.GetAttendanceRecords(className, stream, date);
        return Ok(records);
    }

    [HttpPost]
    public IActionResult MarkAttendance([FromBody] MarkAttendanceRequest req)
    {
        if (string.IsNullOrWhiteSpace(req.SubjectCode) || req.Entries == null || !req.Entries.Any())
        {
            return BadRequest(new { message = "Subject code and student attendance entries are required." });
        }

        var saved = _repo.MarkAttendance(req);
        return Ok(new { message = "Attendance marked and saved successfully.", record = saved });
    }

    [HttpGet("student/{studentId}")]
    public IActionResult GetStudentAttendance(string studentId)
    {
        var (total, attended, percentage, records) = _repo.GetStudentAttendance(studentId);
        return Ok(new
        {
            studentId,
            totalLectures = total,
            attendedLectures = attended,
            attendancePercentage = percentage,
            records
        });
    }
}
