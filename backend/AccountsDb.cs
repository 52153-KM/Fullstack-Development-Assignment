using Microsoft.EntityFrameworkCore;

class AccountsDb : DbContext
{
    public AccountsDb(DbContextOptions<AccountsDb> options)
        : base(options) { }

    public DbSet<Account> Accounts => Set<Account>();
}
