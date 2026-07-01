namespace OnlineVotingAPI.Models
{
    public class Votes
    {
        public int VoteID { get; set; }

        public int UserID { get; set; }

        public int CandidateID { get; set; }

        public int ElectionID { get; set; }

        public DateTime VoteDate { get; set; }
    }
}
