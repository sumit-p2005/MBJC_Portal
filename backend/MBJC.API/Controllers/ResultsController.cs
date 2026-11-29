using MBJC.API.DTOs;
using MBJC.API.Models;
using MBJC.API.Services;
using Microsoft.AspNetCore.Mvc;

namespace MBJC.API.Controllers;

[ApiController]
[Route("api/[controller]")]
public class ResultsController : ControllerBase
{
    private readonly IDataRepository _repo;

    public ResultsController(IDataRepository repo)
    {
        _repo = repo;
    }

    [HttpGet("exams")]
    public IActionResult GetExams()
    {
        return Ok(_repo.GetAllExaminations());
    }

    [HttpPost("exams")]
    public IActionResult CreateExam([FromBody] Examination exam)
    {
        var created = _repo.CreateExamination(exam);
        return Ok(created);
    }

    [HttpPost("exams/{id}/publish")]
    public IActionResult PublishExam(string id, [FromQuery] bool publish = true)
    {
        bool success = _repo.PublishExamination(id, publish);
        if (!success) return NotFound(new { message = "Exam not found." });
        return Ok(new { message = publish ? "Exam results published." : "Exam results unpublished." });
    }

    [HttpPost("marks")]
    public IActionResult EnterMarks([FromBody] EnterMarksRequest req)
    {
        if (string.IsNullOrWhiteSpace(req.ExamId) || string.IsNullOrWhiteSpace(req.SubjectCode))
        {
            return BadRequest(new { message = "Exam ID and Subject Code are required." });
        }

        var saved = _repo.EnterMarks(req);
        return Ok(new { message = req.IsDraft ? "Marks saved as draft." : "Marks submitted successfully.", results = saved });
    }

    [HttpGet("student/{studentId}")]
    public IActionResult GetStudentResults(string studentId)
    {
        var list = _repo.GetStudentResults(studentId);
        return Ok(list);
    }

    [HttpGet("exam/{examId}")]
    public IActionResult GetExamResults(string examId, [FromQuery] string? subjectCode)
    {
        var list = _repo.GetExamResults(examId, subjectCode);
        return Ok(list);
    }
}
