using MBJC.API.DTOs;
using MBJC.API.Services;
using Microsoft.AspNetCore.Mvc;

namespace MBJC.API.Controllers;

[ApiController]
[Route("api/[controller]")]
public class FeesController : ControllerBase
{
    private readonly IDataRepository _repo;

    public FeesController(IDataRepository repo)
    {
        _repo = repo;
    }

    [HttpGet]
    public IActionResult GetAllFees()
    {
        return Ok(_repo.GetAllFees());
    }

    [HttpGet("student/{studentId}")]
    public IActionResult GetStudentFees(string studentId)
    {
        var fees = _repo.GetStudentFees(studentId);
        if (fees == null) return NotFound(new { message = "Fee record not found for student." });
        return Ok(fees);
    }

    [HttpPost("payment")]
    public IActionResult RecordPayment([FromBody] RecordPaymentRequest req)
    {
        if (string.IsNullOrWhiteSpace(req.StudentId) || req.Amount <= 0)
        {
            return BadRequest(new { message = "Valid Student ID and payment amount are required." });
        }

        var txn = _repo.RecordFeePayment(req);
        var updated = _repo.GetStudentFees(req.StudentId);
        return Ok(new
        {
            message = "Payment recorded successfully.",
            transaction = txn,
            feeRecord = updated
        });
    }
}
