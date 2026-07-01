using Microsoft.Data.SqlClient;
using OnlineVotingAPI.Models;
using System.Data;

namespace OnlineVotingAPI.Data
{
    public class VotesData
    {
        string connection =
            "Server=DESKTOP-OT8P5A3\\SQLEXPRESS;Database=OnlineVotingDB;Trusted_Connection=True;TrustServerCertificate=True;";

        // Get all
        public List<Votes> GetAll()
        {
            List<Votes> list = new();

            SqlConnection cnn = new(connection);
            SqlCommand cmd = new("SELECT * FROM Votes", cnn);

            cnn.Open();

            SqlDataReader dr = cmd.ExecuteReader();

            while (dr.Read())
            {
                list.Add(new Votes
                {
                    VoteID = Convert.ToInt32(dr["VoteID"]),
                    UserID = Convert.ToInt32(dr["UserID"]),
                    CandidateID = Convert.ToInt32(dr["CandidateID"]),
                    ElectionID = Convert.ToInt32(dr["ElectionID"]),
                    VoteDate = Convert.ToDateTime(dr["VoteDate"])
                });
            }

            cnn.Close();
            return list;
        }

        // GET BY ID
        public object GetById(int id)
        {
            try
            {
                if (id <= 0)
                    return new { message = "Invalid Vote ID" };

                SqlDataAdapter da =
                    new("SELECT * FROM Votes WHERE VoteID=@id", connection);

                da.SelectCommand.Parameters.AddWithValue("@id", id);

                DataTable dt = new();
                da.Fill(dt);

                if (dt.Rows.Count == 0)
                    return new { message = "Vote ID doesn't exist" };

                DataRow r = dt.Rows[0];

                return new Votes
                {
                    VoteID = (int)r["VoteID"],
                    UserID = (int)r["UserID"],
                    CandidateID = (int)r["CandidateID"],
                    ElectionID = (int)r["ElectionID"],
                    VoteDate = (DateTime)r["VoteDate"]
                };
            }
            catch (Exception ex)
            {
                return new { message = ex.Message };
            }
        }

        // Insert
        public object Insert(Votes v)
        {
            try
            {
                if (v.UserID <= 0)
                    return new { message = "User ID is required" };

                if (v.CandidateID <= 0)
                    return new { message = "Candidate ID is required" };

                if (v.ElectionID <= 0)
                    return new { message = "Election ID is required" };

                // Check user exists 
                if (!Exists("Users", "UserID", v.UserID))
                    return new { message = "User does not exist" };

                // Check candidate exists
                if (!Exists("Candidates", "CandidateID", v.CandidateID))
                    return new { message = "Candidate does not exist" };

                // Check election exists
                if (!Exists("Elections", "ElectionID", v.ElectionID))
                    return new { message = "Election does not exist" };

                // Duplicate vote check 
                SqlConnection checkConn = new(connection);

                SqlCommand dupCmd = new(
                    "SELECT COUNT(*) FROM Votes WHERE UserID=@u AND ElectionID=@e",
                    checkConn);

                dupCmd.Parameters.AddWithValue("@u", v.UserID);
                dupCmd.Parameters.AddWithValue("@e", v.ElectionID);

                checkConn.Open();

                int count = (int)dupCmd.ExecuteScalar();

                checkConn.Close();

                if (count > 0)
                    return new { message = "User already voted in this election" };

                // INSERT
                SqlConnection cnn = new(connection);

                SqlCommand cmd = new(
                    @"INSERT INTO Votes (UserID, CandidateID, ElectionID, VoteDate)
                      VALUES (@u,@c,@e,GETDATE())", cnn);

                cmd.Parameters.AddWithValue("@u", v.UserID);
                cmd.Parameters.AddWithValue("@c", v.CandidateID);
                cmd.Parameters.AddWithValue("@e", v.ElectionID);

                cnn.Open();
                cmd.ExecuteNonQuery();
                cnn.Close();

                return new { message = "Vote added successfully" };
            }
            catch (Exception ex)
            {
                return new { message = ex.Message };
            }
        }

        // UPDATE
        public object Update(Votes v)
        {
            try
            {
                if (v.VoteID <= 0)
                    return new { message = "Invalid Vote ID" };

                SqlConnection cnn = new(connection);

                SqlCommand cmd = new(
                    @"UPDATE Votes
                      SET UserID=@u,
                          CandidateID=@c,
                          ElectionID=@e
                      WHERE VoteID=@id", cnn);

                cmd.Parameters.AddWithValue("@u", v.UserID);
                cmd.Parameters.AddWithValue("@c", v.CandidateID);
                cmd.Parameters.AddWithValue("@e", v.ElectionID);
                cmd.Parameters.AddWithValue("@id", v.VoteID);

                cnn.Open();
                cmd.ExecuteNonQuery();
                cnn.Close();

                return new { message = "Vote updated successfully" };
            }
            catch (Exception ex)
            {
                return new { message = ex.Message };
            }
        }

        // DELETE
        public object Delete(int id)
        {
            try
            {
                if (id <= 0)
                    return new { message = "Invalid Vote ID" };

                SqlConnection cnn = new(connection);

                SqlCommand cmd =
                    new("DELETE FROM Votes WHERE VoteID=@id", cnn);

                cmd.Parameters.AddWithValue("@id", id);

                cnn.Open();
                cmd.ExecuteNonQuery();
                cnn.Close();

                return new { message = "Vote deleted successfully" };
            }
            catch (Exception ex)
            {
                return new { message = ex.Message };
            }
        }

        // SEARCH 
        public object Search(int userId)
        {
            List<Votes> list = new();

            SqlConnection cnn = new(connection);

            SqlCommand cmd = new(
                "SELECT * FROM Votes WHERE UserID=@id",
                cnn);

            cmd.Parameters.AddWithValue("@id", userId);

            cnn.Open();

            SqlDataReader dr = cmd.ExecuteReader();

            while (dr.Read())
            {
                list.Add(new Votes
                {
                    VoteID = Convert.ToInt32(dr["VoteID"]),
                    UserID = Convert.ToInt32(dr["UserID"]),
                    CandidateID = Convert.ToInt32(dr["CandidateID"]),
                    ElectionID = Convert.ToInt32(dr["ElectionID"]),
                    VoteDate = Convert.ToDateTime(dr["VoteDate"])
                });
            }

            cnn.Close();

            if (list.Count == 0)
                return new { message = "No records found" };

            return list;
        }

        // CHECK EXISTS
        private bool Exists(string table, string column, int id)
        {
            SqlDataAdapter da =
                new($"SELECT * FROM {table} WHERE {column}=@id", connection);

            da.SelectCommand.Parameters.AddWithValue("@id", id);

            DataTable dt = new();
            da.Fill(dt);

            return dt.Rows.Count > 0;
        }
    }
}