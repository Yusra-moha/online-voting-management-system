using Microsoft.AspNetCore.Mvc;
using OnlineVotingAPI.Data;
using OnlineVotingAPI.Models;

namespace OnlineVotingAPI.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class UsersController : ControllerBase
    {
        UsersData data = new();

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
        public IActionResult Insert(Users u)
        {
            return Ok(data.Insert(u));
        }

        [HttpPut]
        public IActionResult Update(Users u)
        {
            return Ok(data.Update(u));
        }

        [HttpDelete("{id}")]
        public IActionResult Delete(int id)
        {
            return Ok(data.Delete(id));
        }

        [HttpGet("search/{name}")]
        public IActionResult Search(string name)
        {
            return Ok(data.Search(name));
        }
    }
}