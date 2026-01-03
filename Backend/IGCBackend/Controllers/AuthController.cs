using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using IGCBackend.Data;
using IGCBackend.Models;

namespace IGCBackend.Controllers
{
    [ApiController]
    [Route("api/auth")]
    public class AuthController : ControllerBase
    {
        private readonly AppDbContext _context;

        public AuthController(AppDbContext context)
        {
            _context = context;
        }

        [HttpPost("login")]
        public async Task<IActionResult> Login([FromBody] LoginRequest req)
        {
            if (!ModelState.IsValid)
                return BadRequest();

            var user = await _context.Users
                .FirstOrDefaultAsync(u => u.Email == req.Email && u.Password == req.Password);


if (user == null)
    return Unauthorized("Invalid email or password");

return Ok(user);
        }
    }

    public class LoginRequest
    {
        public string Email { get; set; }
        public string Password { get; set; }
    }
}
