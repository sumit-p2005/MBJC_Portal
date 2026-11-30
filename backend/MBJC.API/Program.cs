using System.Text.Json.Serialization;
using MBJC.API.Services;

var builder = WebApplication.CreateBuilder(args);

// Add services to the container.
builder.Services.AddSingleton<FirebaseService>();
builder.Services.AddSingleton<IDataRepository, DataRepository>();

builder.Services.AddControllers()
    .AddJsonOptions(options =>
    {
        options.JsonSerializerOptions.PropertyNamingPolicy = System.Text.Json.JsonNamingPolicy.CamelCase;
        options.JsonSerializerOptions.Converters.Add(new JsonStringEnumConverter());
    });

builder.Services.AddCors(options =>
{
    options.AddPolicy("AllowAll", policy =>
    {
        policy.SetIsOriginAllowed(_ => true)
              .AllowAnyMethod()
              .AllowAnyHeader()
              .AllowCredentials();
    });
});

builder.Services.AddEndpointsApiExplorer();
builder.Services.AddSwaggerGen(c =>
{
    c.SwaggerDoc("v1", new()
    {
        Title = "Mahatma Basweshwar Junior College (MBJC) Management API",
        Version = "v1",
        Description = "REST API for MBJC Junior College Portal (Class XI & XII, Devnandra, Maharashtra)"
    });
});

var app = builder.Build();

// Enable Swagger in all environments for demonstration
app.UseSwagger();
app.UseSwaggerUI(c =>
{
    c.SwaggerEndpoint("/swagger/v1/swagger.json", "MBJC API v1");
    c.RoutePrefix = "swagger";
});

app.UseCors("AllowAll");

app.MapControllers();

// Health check endpoint
app.MapGet("/", () => Results.Ok(new
{
    college = "Mahatma Basweshwar Junior College",
    location = "Devnandra, Taluka Pathri, Dist. Parbhani, Maharashtra",
    system = "MBJC Management Portal API",
    academicYear = "2026-2027",
    status = "Active",
    swaggerUrl = "/swagger"
}));

app.Run();
