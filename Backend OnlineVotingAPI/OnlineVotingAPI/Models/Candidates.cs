namespace OnlineVotingAPI.Models
{
    public class Candidates
    {
        public int CandidateID { get; set; }

        public string FullName { get; set; }

        public string PartyName { get; set; }

        public int ElectionID { get; set; }
    }
}
