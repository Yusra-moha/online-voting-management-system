namespace OnlineVotingAPI.Models
{
    public class Elections
    {
        public int ElectionID { get; set; }

        public string ElectionName { get; set; }

        public DateTime StartDate { get; set; }

        public DateTime EndDate { get; set; }
    }
}
