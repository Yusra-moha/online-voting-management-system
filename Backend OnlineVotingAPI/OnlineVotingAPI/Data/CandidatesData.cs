using Microsoft.Data.SqlClient;
using OnlineVotingAPI.Models;
using System.Data;

namespace OnlineVotingAPI.Data
{
    public class CandidatesData
    {
        string connection =
            "Server=DESKTOP-OT8P5A3\\SQLEXPRESS;Database=OnlineVotingDB;Trusted_Connection=True;TrustServerCertificate=True;";

        // Get all
        public List<Candidates> GetAll()
        {
            List<Candidates> list = new();

            SqlConnection cnn = new(connection);
            SqlCommand cmd = new("SELECT * FROM Candidates", cnn);

            cnn.Open();
            SqlDataReader dr = cmd.ExecuteReader();

            while (dr.Read())
            {
                list.Add(new Candidates
                {
                    CandidateID = Convert.ToInt32(dr["CandidateID"]),
                    FullName = dr["FullName"].ToString(),
                    PartyName = dr["PartyName"].ToString(),
                    ElectionID = Convert.ToInt32(dr["ElectionID"])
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
                    return new { message = "Invalid Candidate ID" };

                SqlDataAdapter da =
                    new("SELECT * FROM Candidates WHERE CandidateID=@id", connection);

                da.SelectCommand.Parameters.AddWithValue("@id", id);

                DataTable dt = new();
                da.Fill(dt);

                if (dt.Rows.Count == 0)
                    return new { message = "Candidate ID doesn't exist" };

                DataRow r = dt.Rows[0];

                return new Candidates
                {
                    CandidateID = (int)r["CandidateID"],
                    FullName = r["FullName"].ToString(),
                    PartyName = r["PartyName"].ToString(),
                    ElectionID = (int)r["ElectionID"]
                };
            }
            catch (Exception ex)
            {
                return new { message = ex.Message };
            }
        }

        //Insert
        public object Insert(Candidates c)
        {
            try
            {
                // Validation
                if (string.IsNullOrWhiteSpace(c.FullName))
                    return new { message = "Full Name is required" };

                if (string.IsNullOrWhiteSpace(c.PartyName))
                    return new { message = "Party Name is required" };

                if (c.ElectionID <= 0)
                    return new { message = "Election ID is required" };

                // Check Election exists 
                SqlConnection checkElection = new(connection);

                SqlCommand checkCmd = new(
                    "SELECT COUNT(*) FROM Elections WHERE ElectionID=@id",
                    checkElection);

                checkCmd.Parameters.AddWithValue("@id", c.ElectionID);

                checkElection.Open();

                int exists = (int)checkCmd.ExecuteScalar();

                checkElection.Close();

                if (exists == 0)
                    return new { message = "Election ID doesn't exist" };

                // Duplicate check
                SqlConnection checkDup = new(connection);

                SqlCommand dupCmd = new(
                    "SELECT COUNT(*) FROM Candidates WHERE FullName=@name",
                    checkDup);

                dupCmd.Parameters.AddWithValue("@name", c.FullName);

                checkDup.Open();

                int dup = (int)dupCmd.ExecuteScalar();

                checkDup.Close();

                if (dup > 0)
                    return new { message = "Candidate already exists" };

                // INSERT
                SqlConnection cnn = new(connection);

                SqlCommand cmd = new(
                    @"INSERT INTO Candidates (FullName, PartyName, ElectionID)
                      VALUES (@n,@p,@e)", cnn);

                cmd.Parameters.AddWithValue("@n", c.FullName);
                cmd.Parameters.AddWithValue("@p", c.PartyName);
                cmd.Parameters.AddWithValue("@e", c.ElectionID);

                cnn.Open();
                cmd.ExecuteNonQuery();
                cnn.Close();

                return new { message = "Candidate inserted successfully" };
            }
            catch (Exception ex)
            {
                return new { message = ex.Message };
            }
        }

        // UPDATE
        public object Update(Candidates c)
        {
            try
            {
                if (c.CandidateID <= 0)
                    return new { message = "Invalid Candidate ID" };

                SqlConnection cnn = new(connection);

                SqlCommand cmd = new(
                    @"UPDATE Candidates
                      SET FullName=@n,
                          PartyName=@p,
                          ElectionID=@e
                      WHERE CandidateID=@id", cnn);

                cmd.Parameters.AddWithValue("@id", c.CandidateID);
                cmd.Parameters.AddWithValue("@n", c.FullName);
                cmd.Parameters.AddWithValue("@p", c.PartyName);
                cmd.Parameters.AddWithValue("@e", c.ElectionID);

                cnn.Open();
                cmd.ExecuteNonQuery();
                cnn.Close();

                return new { message = "Candidate updated successfully" };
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
                    return new { message = "Invalid Candidate ID" };

                SqlConnection cnn = new(connection);

                SqlCommand cmd = new(
                    "DELETE FROM Candidates WHERE CandidateID=@id", cnn);

                cmd.Parameters.AddWithValue("@id", id);

                cnn.Open();
                cmd.ExecuteNonQuery();
                cnn.Close();

                return new { message = "Candidate deleted successfully" };
            }
            catch (Exception ex)
            {
                return new { message = ex.Message };
            }
        }

        // SEARCH 
        public object Search(string name)
        {
            List<Candidates> list = new();

            SqlConnection cnn = new(connection);

            SqlCommand cmd = new(
                "SELECT * FROM Candidates WHERE FullName LIKE '%' + @name + '%'",
                cnn);

            cmd.Parameters.AddWithValue("@name", name);

            cnn.Open();

            SqlDataReader dr = cmd.ExecuteReader();

            while (dr.Read())
            {
                list.Add(new Candidates
                {
                    CandidateID = Convert.ToInt32(dr["CandidateID"]),
                    FullName = dr["FullName"].ToString(),
                    PartyName = dr["PartyName"].ToString(),
                    ElectionID = Convert.ToInt32(dr["ElectionID"])
                });
            }

            cnn.Close();

            if (list.Count == 0)
                return new { message = "No records found" };

            return list;
        }
    }
}