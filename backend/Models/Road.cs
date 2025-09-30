namespace BestBurgerApi.Models;

public class Road
{
    public string Id { get; set; } = string.Empty;
    public string RoadName { get; set; } = string.Empty;
    public string City { get; set; } = string.Empty;
    public string RoadType { get; set; } = string.Empty;
    public int Lanes { get; set; }
    public int SpeedKph { get; set; }
    public double TrafficIndex { get; set; }
    public string Direction { get; set; } = string.Empty;
    public string Wkt { get; set; } = string.Empty;
}

public class AnalysisRequest
{
    public string? City { get; set; }
    public int? MinimumLanes { get; set; }
    public string? RoadType { get; set; }
}

public class AnalysisResponse
{
    public List<RoadRecommendation> TopRoads { get; set; } = new();
}

public class RoadRecommendation
{
    public string Id { get; set; } = string.Empty;
    public string RoadName { get; set; } = string.Empty;
    public string City { get; set; } = string.Empty;
    public string RoadType { get; set; } = string.Empty;
    public int Lanes { get; set; }
    public int SpeedKph { get; set; }
    public double TrafficIndex { get; set; }
    public string Direction { get; set; } = string.Empty;
    public string Reason { get; set; } = string.Empty;
    public double Score { get; set; }
}