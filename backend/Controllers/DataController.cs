using Microsoft.AspNetCore.Mvc;
using Newtonsoft.Json;

namespace BestBurgerApi.Controllers;

[ApiController]
[Route("api/[controller]")]
public class DataController : ControllerBase
{
    [HttpGet("geojson")]
    public async Task<IActionResult> GetGeoJsonData()
    {
        try
        {
            var geoJsonPath = Path.Combine(Directory.GetCurrentDirectory(), "Data", "selangor_roads_mock.geojson");
            
            if (!System.IO.File.Exists(geoJsonPath))
            {
                return NotFound("GeoJSON data file not found");
            }

            var geoJsonContent = await System.IO.File.ReadAllTextAsync(geoJsonPath);
            
            // Return raw JSON content with proper content type
            return Content(geoJsonContent, "application/json");
        }
        catch (Exception ex)
        {
            return StatusCode(500, new { error = "Failed to load GeoJSON data", message = ex.Message });
        }
    }
}