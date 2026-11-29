using MBJC.API.Models;
using MBJC.API.Services;
using Microsoft.AspNetCore.Mvc;

namespace MBJC.API.Controllers;

[ApiController]
[Route("api/[controller]")]
public class TimetableController : ControllerBase
{
    private readonly IDataRepository _repo;

    public TimetableController(IDataRepository repo)
    {
        _repo = repo;
    }

    [HttpGet]
    public IActionResult GetTimetable([FromQuery] string? className, [FromQuery] string? stream, [FromQuery] string? division, [FromQuery] string? teacherName)
    {
        var list = _repo.GetTimetable(className, stream, division, teacherName);
        return Ok(list);
    }

    [HttpPost]
    public IActionResult SaveTimetable([FromBody] List<TimetableEntry> entries)
    {
        _repo.SaveTimetable(entries);
        return Ok(new { message = "Timetable schedule saved successfully." });
    }
}
