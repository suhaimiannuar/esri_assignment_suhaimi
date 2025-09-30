using BestBurgerApi.Models;
using CsvHelper;
using CsvHelper.Configuration.Attributes;

namespace BestBurgerApi.Services;

public interface IRoadAnalysisService
{
    Task<List<Road>> LoadRoadDataAsync();
    AnalysisResponse AnalyzeRoads(AnalysisRequest request);
}

public class RoadAnalysisService : IRoadAnalysisService
{
    private List<Road> _roads = new();
    
    public async Task<List<Road>> LoadRoadDataAsync()
    {
        if (_roads.Any())
            return _roads;

        var csvPath = Path.Combine(Directory.GetCurrentDirectory(), "Data", "selangor_roads_mock.csv");
        
        if (!File.Exists(csvPath))
        {
            // Fallback to project root
            csvPath = Path.Combine(Directory.GetCurrentDirectory(), "..", "selangor_roads_mock.csv");
        }

        if (!File.Exists(csvPath))
        {
            throw new FileNotFoundException("Could not find selangor_roads_mock.csv");
        }

        using var reader = new StringReader(await File.ReadAllTextAsync(csvPath));
        using var csv = new CsvReader(reader, System.Globalization.CultureInfo.InvariantCulture);
        
        var records = new List<Road>();
        await foreach (var record in csv.GetRecordsAsync<CsvRoad>())
        {
            records.Add(new Road
            {
                Id = record.Id,
                RoadName = record.Road_Name,
                City = record.City,
                RoadType = record.Road_Type,
                Lanes = record.Lanes,
                SpeedKph = record.Speed_Kph,
                TrafficIndex = record.Traffic_Index,
                Direction = record.Direction,
                Wkt = record.Wkt
            });
        }
        
        _roads = records;
        return _roads;
    }

    public AnalysisResponse AnalyzeRoads(AnalysisRequest request)
    {
        var roads = _roads.AsQueryable();

        // Apply filters
        if (!string.IsNullOrEmpty(request.City))
        {
            roads = roads.Where(r => r.City.Equals(request.City, StringComparison.OrdinalIgnoreCase));
        }

        if (request.MinimumLanes.HasValue)
        {
            roads = roads.Where(r => r.Lanes >= request.MinimumLanes.Value);
        }

        if (!string.IsNullOrEmpty(request.RoadType))
        {
            roads = roads.Where(r => r.RoadType.Equals(request.RoadType, StringComparison.OrdinalIgnoreCase));
        }

        // Calculate scores and rank
        var recommendations = roads.Select(road => new RoadRecommendation
        {
            Id = road.Id,
            RoadName = road.RoadName,
            City = road.City,
            RoadType = road.RoadType,
            Lanes = road.Lanes,
            SpeedKph = road.SpeedKph,
            TrafficIndex = road.TrafficIndex,
            Direction = road.Direction,
            Score = CalculateScore(road),
            Reason = GenerateReason(road)
        })
        .OrderByDescending(r => r.Score)
        .Take(10)
        .ToList();

        return new AnalysisResponse { TopRoads = recommendations };
    }

    private double CalculateScore(Road road)
    {
        // Primary scoring based on traffic index
        double score = road.TrafficIndex * 100;
        
        // Bonus points for more lanes (more capacity for customers)
        score += road.Lanes * 5;
        
        // Bonus points for different road types
        score += road.RoadType.ToLower() switch
        {
            "expressway" => 20,
            "primary" => 15,
            "secondary" => 10,
            _ => 0
        };
        
        // Bonus for two-way roads (more visibility)
        if (road.Direction.Equals("two_way", StringComparison.OrdinalIgnoreCase))
            score += 10;

        return Math.Round(score, 2);
    }

    private string GenerateReason(Road road)
    {
        var reasons = new List<string>();
        
        if (road.TrafficIndex >= 0.8)
            reasons.Add("Very high traffic volume");
        else if (road.TrafficIndex >= 0.6)
            reasons.Add("High traffic volume");
        else if (road.TrafficIndex >= 0.4)
            reasons.Add("Moderate traffic volume");
        else
            reasons.Add("Lower traffic volume");

        if (road.Lanes >= 4)
            reasons.Add("multiple lanes for good accessibility");
        
        if (road.RoadType.Equals("expressway", StringComparison.OrdinalIgnoreCase))
            reasons.Add("major expressway location");
        else if (road.RoadType.Equals("primary", StringComparison.OrdinalIgnoreCase))
            reasons.Add("primary road with good visibility");

        if (road.Direction.Equals("two_way", StringComparison.OrdinalIgnoreCase))
            reasons.Add("two-way traffic increases customer reach");

        return string.Join(", ", reasons);
    }
}

// CSV mapping class to handle column names with underscores
public class CsvRoad
{
    [Name("id")]
    public string Id { get; set; } = string.Empty;
    
    [Name("road_name")]
    public string Road_Name { get; set; } = string.Empty;
    
    [Name("city")]
    public string City { get; set; } = string.Empty;
    
    [Name("road_type")]
    public string Road_Type { get; set; } = string.Empty;
    
    [Name("lanes")]
    public int Lanes { get; set; }
    
    [Name("speed_kph")]
    public int Speed_Kph { get; set; }
    
    [Name("traffic_index")]
    public double Traffic_Index { get; set; }
    
    [Name("direction")]
    public string Direction { get; set; } = string.Empty;
    
    [Name("wkt")]
    public string Wkt { get; set; } = string.Empty;
}