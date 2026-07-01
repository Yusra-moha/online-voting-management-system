using Microsoft.Data.SqlClient;
using OnlineVotingAPI.Models;
using System.Data;

namespace OnlineVotingAPI.Data
{
    public class ElectionsData
    {
        string connection =
            "Server=DESKTOP-OT8P5A3\\SQLEXPRESS;Database=OnlineVotingDB;Trusted_Connection=True;TrustServerCertificate=True;";

        //Get all
        public List<Elections> GetAll()
        {
            List<Elections> list = new();

            try
            {
                SqlDataAdapter da = new("SELECT * FROM Elections", connection);
                DataTable dt = new();
                da.Fill(dt);

                foreach (DataRow r in dt.Rows)
                {
                    list.Add(new Elections
                    {
                        ElectionID = (int)r["ElectionID"],
                        ElectionName = r["ElectionName"].ToString(),
                        StartDate = (DateTime)r["StartDate"],
                        EndDate = (DateTime)r["EndDate"]
                    });
                }
            }
            catch (Exception ex)
            {
                throw new Exception(ex.Message);
            }

            return list;
        }

        //Get by ID
        public object GetById(int id)
        {
            try
            {
                if (id <= 0)
                    return new { message = "Invalid Election ID" };

                SqlDataAdapter da = new("SELECT * FROM Elections WHERE ElectionID=@id", connection);
                da.SelectCommand.Parameters.AddWithValue("@id", id);

                DataTable dt = new();
                da.Fill(dt);

                if (dt.Rows.Count == 0)
                    return new { message = "Election ID doesn't exist" };

                DataRow r = dt.Rows[0];

                return new Elections
                {
                    ElectionID = (int)r["ElectionID"],
                    ElectionName = r["ElectionName"].ToString(),
                    StartDate = (DateTime)r["StartDate"],
                    EndDate = (DateTime)r["EndDate"]
                };
            }
            catch (Exception ex)
            {
                return new { message = ex.Message };
            }
        }

        //Insert
        public object Insert(Elections e)
        {
            try
            {
                if (string.IsNullOrWhiteSpace(e.ElectionName))
                    return new { message = "Election Name is required" };

                if (e.StartDate == default || e.EndDate == default)
                    return new { message = "Start Date and End Date are required" };

                if (e.EndDate < e.StartDate)
                    return new { message = "End Date cannot be before Start Date" };

                // Duplicate check (ExecuteScalar)
                SqlConnection checkConn = new(connection);

                SqlCommand checkCmd = new(
                    "SELECT COUNT(*) FROM Elections WHERE ElectionName=@name",
                    checkConn);

                checkCmd.Parameters.AddWithValue("@name", e.ElectionName);

                checkConn.Open();

                int count = (int)checkCmd.ExecuteScalar();

                checkConn.Close();

                if (count > 0)
                    return new { message = "Election already exists" };

                // INSERT (ExecuteNonQuery)
                SqlConnection cnn = new(connection);

                SqlCommand cmd = new(
                    @"INSERT INTO Elections (ElectionName, StartDate, EndDate)
                      VALUES (@n,@s,@e)", cnn);

                cmd.Parameters.AddWithValue("@n", e.ElectionName);
                cmd.Parameters.AddWithValue("@s", e.StartDate);
                cmd.Parameters.AddWithValue("@e", e.EndDate);

                cnn.Open();
                cmd.ExecuteNonQuery();
                cnn.Close();

                return new { message = "Election inserted successfully" };
            }
            catch (Exception ex)
            {
                return new { message = ex.Message };
            }
        }

        //Update
        public object Update(Elections e)
        {
            try
            {
                if (e.ElectionID <= 0)
                    return new { message = "Invalid Election ID" };

                if (string.IsNullOrWhiteSpace(e.ElectionName))
                    return new { message = "Election Name is required" };

                SqlDataAdapter checkId =
                    new("SELECT * FROM Elections WHERE ElectionID=@id", connection);

                checkId.SelectCommand.Parameters.AddWithValue("@id", e.ElectionID);

                DataTable dt = new();
                checkId.Fill(dt);

                if (dt.Rows.Count == 0)
                    return new { message = "Election ID doesn't exist" };

                SqlConnection cnn = new(connection);

                SqlCommand cmd = new(
                    @"UPDATE Elections
                      SET ElectionName=@n,
                          StartDate=@s,
                          EndDate=@e
                      WHERE ElectionID=@id", cnn);

                cmd.Parameters.AddWithValue("@id", e.ElectionID);
                cmd.Parameters.AddWithValue("@n", e.ElectionName);
                cmd.Parameters.AddWithValue("@s", e.StartDate);
                cmd.Parameters.AddWithValue("@e", e.EndDate);

                cnn.Open();
                cmd.ExecuteNonQuery();
                cnn.Close();

                return new { message = "Election updated successfully" };
            }
            catch (Exception ex)
            {
                return new { message = ex.Message };
            }
        }

        //Delete
        public object Delete(int id)
        {
            try
            {
                if (id <= 0)
                    return new { message = "Invalid Election ID" };

                SqlDataAdapter check =
                    new("SELECT * FROM Elections WHERE ElectionID=@id", connection);

                check.SelectCommand.Parameters.AddWithValue("@id", id);

                DataTable dt = new();
                check.Fill(dt);

                if (dt.Rows.Count == 0)
                    return new { message = "Election ID doesn't exist" };

                SqlConnection cnn = new(connection);

                SqlCommand cmd =
                    new("DELETE FROM Elections WHERE ElectionID=@id", cnn);

                cmd.Parameters.AddWithValue("@id", id);

                cnn.Open();
                cmd.ExecuteNonQuery();
                cnn.Close();

                return new { message = "Election deleted successfully" };
            }
            catch (Exception ex)
            {
                return new { message = ex.Message };
            }
        }

        //Search
        public object Search(string name)
        {
            SqlDataAdapter da = new(
                "SELECT * FROM Elections WHERE ElectionName LIKE '%' + @name + '%'",
                connection);

            da.SelectCommand.Parameters.AddWithValue("@name", name);

            DataTable dt = new();
            da.Fill(dt);

            if (dt.Rows.Count == 0)
                return new { message = "No records found" };

            List<Elections> list = new();

            foreach (DataRow r in dt.Rows)
            {
                list.Add(new Elections
                {
                    ElectionID = (int)r["ElectionID"],
                    ElectionName = r["ElectionName"].ToString(),
                    StartDate = (DateTime)r["StartDate"],
                    EndDate = (DateTime)r["EndDate"]
                });
            }

            return list;
        }
    }
}