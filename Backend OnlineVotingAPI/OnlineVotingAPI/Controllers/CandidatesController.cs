using Microsoft.AspNetCore.Mvc;
using OnlineVotingAPI.Data;
using OnlineVotingAPI.Models;

namespace OnlineVotingAPI.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class CandidatesController : ControllerBase
    {
        CandidatesData data = new();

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
        public IActionResult Insert(Candidates c)
        {
            return Ok(data.Insert(c));
        }

        [HttpPut]
        public IActionResult Update(Candidates c)
        {
            return Ok(data.Update(c));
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