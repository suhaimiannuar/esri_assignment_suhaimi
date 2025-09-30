using Microsoft.AspNetCore.Mvc;

namespace BestBurgerApi.Controllers;

[ApiController]
[Route("api/[controller]")]
public class HealthController : ControllerBase
{
    [HttpGet]
    public IActionResult Get()
    {
        return Ok(new { status = "OK", message = "Best Burger API is running", timestamp = DateTime.UtcNow });
    }
}