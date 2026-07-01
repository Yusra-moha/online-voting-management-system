using Microsoft.AspNetCore.Mvc;
using OnlineVotingAPI.Data;
using OnlineVotingAPI.Models;

namespace OnlineVotingAPI.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class ElectionsController : ControllerBase
    {
        ElectionsData data = new();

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
        public IActionResult Insert(Elections e)
        {
            return Ok(data.Insert(e));
        }

        [HttpPut]
        public IActionResult Update(Elections e)
        {
            return Ok(data.Update(e));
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