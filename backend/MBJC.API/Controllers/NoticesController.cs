using MBJC.API.DTOs;
using MBJC.API.Models;
using MBJC.API.Services;
using Microsoft.AspNetCore.Mvc;

namespace MBJC.API.Controllers;

[ApiController]
[Route("api/[controller]")]
public class NoticesController : ControllerBase
{
    private readonly IDataRepository _repo;

    public NoticesController(IDataRepository repo)
    {
        _repo = repo;
    }

    [HttpGet]
    public IActionResult GetNotices([FromQuery] string? targetAudience)
    {
        var list = _repo.GetNotices(targetAudience);
        return Ok(list);
    }

    [HttpPost]
    public IActionResult CreateNotice([FromBody] CreateNoticeRequest req)
    {
        if (string.IsNullOrWhiteSpace(req.Title) || string.IsNullOrWhiteSpace(req.Content))
        {
            return BadRequest(new { message = "Notice title and content cannot be blank." });
        }

        var notice = _repo.CreateNotice(req);
        return Ok(notice);
    }

    [HttpPut("{id}")]
    public IActionResult UpdateNotice(string id, [FromBody] Notice notice)
    {
        notice.Id = id;
        bool success = _repo.UpdateNotice(notice);
        if (!success) return NotFound(new { message = "Notice not found." });
        return Ok(notice);
    }

    [HttpDelete("{id}")]
    public IActionResult DeleteNotice(string id)
    {
        bool success = _repo.DeleteNotice(id);
        if (!success) return NotFound(new { message = "Notice not found." });
        return Ok(new { message = "Notice deleted successfully." });
    }
}
