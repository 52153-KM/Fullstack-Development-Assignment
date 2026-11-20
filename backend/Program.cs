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
    var existingAccount = await db.Accounts
        .FirstOrDefaultAsync(a => a.Email == account.Email);

    if (existingAccount != null)
    {
        return Results.BadRequest("This email matches a stored one.");
    }
    else
    {
        db.Accounts.Add(account);
        await db.SaveChangesAsync();
        return Results.Created($"/accounts/{account.Id}", account);
    }
});

/*app.MapPost("/accounts/compare-email", async (AccountCheckRequest request, AccountsDb db) =>
{
    //var existingAccount = await db.Accounts
    //    .FirstOrDefaultAsync(a => a.Id == request.AccountId);

    //if (existingAccount is null)
    //{
    //    return Results.NotFound("Account not found.");
    //}

    var existingAccount = await db.Accounts
        .FirstOrDefaultAsync(a => a.Email == request.Email);

    if (existingAccount != null)
    {
        return Results.BadRequest("This email matches a stored one.");
    }

    return Results.Ok(new { IsAvailable = true });
});*/



app.UseCors(MyAllowSpecificOrigins);
app.Run();
