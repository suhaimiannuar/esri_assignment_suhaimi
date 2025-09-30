using Microsoft.AspNetCore.Mvc;
using BestBurgerApi.Models;
using BestBurgerApi.Services;

namespace BestBurgerApi.Controllers;

[ApiController]
[Route("api/[controller]")]
public class AnalysisController : ControllerBase
{
    private readonly IRoadAnalysisService _roadAnalysisService;

    public AnalysisController(IRoadAnalysisService roadAnalysisService)
    {
        _roadAnalysisService = roadAnalysisService;
    }

    [HttpPost]
    public async Task<IActionResult> AnalyzeRoads([FromBody] AnalysisRequest request)
    {
        try
        {
            // Load data if not already loaded
            await _roadAnalysisService.LoadRoadDataAsync();
            
            // Perform analysis
            var result = _roadAnalysisService.AnalyzeRoads(request);
            
            return Ok(result);
        }
        catch (FileNotFoundException ex)
        {
            return BadRequest(new { error = "Dataset not found", message = ex.Message });
        }
        catch (Exception ex)
        {
            return StatusCode(500, new { error = "Internal server error", message = ex.Message });
        }
    }

    [HttpGet("cities")]
    public async Task<IActionResult> GetCities()
    {
        try
        {
            var roads = await _roadAnalysisService.LoadRoadDataAsync();
            var cities = roads.Select(r => r.City).Distinct().OrderBy(c => c).ToList();
            return Ok(cities);
        }
        catch (Exception ex)
        {
            return StatusCode(500, new { error = "Internal server error", message = ex.Message });
        }
    }

    [HttpGet("road-types")]
    public async Task<IActionResult> GetRoadTypes()
    {
        try
        {
            var roads = await _roadAnalysisService.LoadRoadDataAsync();
            var roadTypes = roads.Select(r => r.RoadType).Distinct().OrderBy(rt => rt).ToList();
            return Ok(roadTypes);
        }
        catch (Exception ex)
        {
            return StatusCode(500, new { error = "Internal server error", message = ex.Message });
        }
    }
}