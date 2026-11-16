using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using static Microsoft.EntityFrameworkCore.DbLoggerCategory;
using Microsoft.AspNetCore.Http.HttpResults;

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

app.MapPost("/accounts", async (Account account, AccountsDb db) =>
{
    db.Accounts.Add(account);
    await db.SaveChangesAsync();

    return Results.Created($"/accounts/{account.Id}", account);
});

app.MapPost("/accounts/compare-email", async (AccountCheckRequest request, AccountsDb db) =>
{
    var existingAccount = await db.Accounts.FirstOrDefaultAsync(a => a.Id == request.AccountId);

    if (existingAccount == null)
    {
        return Results.NotFound();
    }

    var emailMatches = string.Equals(existingAccount.Email, request.Email, StringComparison.OrdinalIgnoreCase);

    return Results.BadRequest("This email matches a stored one");
});



app.UseCors(MyAllowSpecificOrigins);
app.Run();
