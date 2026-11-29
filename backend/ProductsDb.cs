using Microsoft.EntityFrameworkCore;

public class ProductsDb : DbContext
{
    public ProductsDb(DbContextOptions<ProductsDb> options)
        : base(options) { }

    public DbSet<Product> Products => Set<Product>();
}