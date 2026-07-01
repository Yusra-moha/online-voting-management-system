using Microsoft.AspNetCore.Mvc;
using OnlineVotingAPI.Data;
using OnlineVotingAPI.Models;

namespace OnlineVotingAPI.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class VotesController : ControllerBase
    {
        VotesData data = new();

        [HttpGet]
        public IActionResult GetAll()
        {
            return Ok(data.GetAll());
        }

        [HttpGet("{id}")]
        public IActionResult GetById(int id)
        {
            return Ok(data.GetById(id));
        }

        [HttpPost]
        public IActionResult Insert(Votes v)
        {
            return Ok(data.Insert(v));
        }

        [HttpDelete("{id}")]
        public IActionResult Delete(int id)
        {
            return Ok(data.Delete(id));
        }
    }
}