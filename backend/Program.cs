using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;

var MyAllowSpecificOrigins = "_myAllowSpecificOrigins";
var builder = WebApplication.CreateBuilder(args);
builder.Services.AddDbContext<AccountsDb>(opt => opt.UseInMemoryDatabase("AccountsList"));
builder.Services.AddCors(options =>
{
    options.AddPolicy(name: MyAllowSpecificOrigins,
        policy =>
        {
            policy.WithOrigins("http://localhost:5173").AllowAnyMethod().AllowAnyHeader();
        });
});

var app = builder.Build();

app.MapGet("/accounts", async (AccountsDb db) =>
    await db.Accounts.ToListAsync());

app.MapPost("/accounts", async ([FromBody] Account account, AccountsDb db) =>
{
    db.Accounts.Add(account);
    await db.SaveChangesAsync();

    return Results.Created($"/accounts/{account.Id}", account);
});

app.UseCors(MyAllowSpecificOrigins);
app.Run();
