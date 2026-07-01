using Microsoft.Data.SqlClient;
using OnlineVotingAPI.Models;
using System.Data;

namespace OnlineVotingAPI.Data
{
    public class UsersData
    {
        string connection =
            "Server=DESKTOP-OT8P5A3\\SQLEXPRESS;Database=OnlineVotingDB;Trusted_Connection=True;TrustServerCertificate=True;";

        // Get all
        public List<Users> GetAll()
        {
            List<Users> list = new();

            try
            {
                SqlConnection cnn = new(connection);

                SqlCommand cmd = new("SELECT * FROM Users", cnn);

                cnn.Open();

                SqlDataReader dr = cmd.ExecuteReader();

                while (dr.Read())
                {
                    list.Add(new Users
                    {
                        UserID = Convert.ToInt32(dr["UserID"]),
                        FullName = dr["FullName"].ToString(),
                        Email = dr["Email"].ToString(),
                        PasswordHash = dr["PasswordHash"].ToString(),
                        Role = dr["Role"].ToString()
                    });
                }

                cnn.Close();
            }
            catch (Exception ex)
            {
                throw new Exception(ex.Message);
            }

            return list;
        }

        // Get by id
        public object GetById(int id)
        {
            try
            {
                if (id <= 0)
                    return new { message = "Invalid User ID" };

                SqlDataAdapter da = new("SELECT * FROM Users WHERE UserID=@id", connection);
                da.SelectCommand.Parameters.AddWithValue("@id", id);

                DataTable dt = new();
                da.Fill(dt);

                if (dt.Rows.Count == 0)
                    return new { message = "User ID doesn't exist" };

                DataRow r = dt.Rows[0];

                return new Users
                {
                    UserID = (int)r["UserID"],
                    FullName = r["FullName"].ToString(),
                    Email = r["Email"].ToString(),
                    PasswordHash = r["PasswordHash"].ToString(),
                    Role = r["Role"].ToString()
                };
            }
            catch (Exception ex)
            {
                return new { message = ex.Message };
            }
        }

        // Insert
        public object Insert(Users u)
        {
            try
            {
                // VALIDATION
                if (string.IsNullOrWhiteSpace(u.FullName))
                    return new { message = "Full Name is required" };

                if (string.IsNullOrWhiteSpace(u.Email))
                    return new { message = "Email is required" };

                if (!u.Email.Contains("@"))
                    return new { message = "Invalid Email" };

                if (string.IsNullOrWhiteSpace(u.PasswordHash))
                    return new { message = "Password is required" };

                if (string.IsNullOrWhiteSpace(u.Role))
                    return new { message = "Role is required" };

                // Duplicate check 
                SqlConnection checkConn = new(connection);

                SqlCommand checkCmd = new(
                    "SELECT COUNT(*) FROM Users WHERE Email=@e",
                    checkConn);

                checkCmd.Parameters.AddWithValue("@e", u.Email);

                checkConn.Open();

                int count = (int)checkCmd.ExecuteScalar();

                checkConn.Close();

                if (count > 0)
                    return new { message = "Email already exists" };

                // insert
                SqlConnection cnn = new(connection);

                SqlCommand cmd = new(
                    "INSERT INTO Users (FullName, Email, PasswordHash, Role) VALUES (@n,@e,@p,@r)",
                    cnn);

                cmd.Parameters.AddWithValue("@n", u.FullName);
                cmd.Parameters.AddWithValue("@e", u.Email);
                cmd.Parameters.AddWithValue("@p", u.PasswordHash);
                cmd.Parameters.AddWithValue("@r", u.Role);

                cnn.Open();
                cmd.ExecuteNonQuery();
                cnn.Close();

                return new { message = "User inserted successfully" };
            }
            catch (Exception ex)
            {
                return new { message = ex.Message };
            }
        }

        // UPDATE 
        public object Update(Users u)
        {
            try
            {
                if (u.UserID <= 0)
                    return new { message = "Invalid User ID" };

                SqlConnection cnn = new(connection);

                SqlCommand cmd = new(
                    @"UPDATE Users
                      SET FullName=@n,
                          Email=@e,
                          PasswordHash=@p,
                          Role=@r
                      WHERE UserID=@id", cnn);

                cmd.Parameters.AddWithValue("@id", u.UserID);
                cmd.Parameters.AddWithValue("@n", u.FullName);
                cmd.Parameters.AddWithValue("@e", u.Email);
                cmd.Parameters.AddWithValue("@p", u.PasswordHash);
                cmd.Parameters.AddWithValue("@r", u.Role);

                cnn.Open();
                cmd.ExecuteNonQuery();
                cnn.Close();

                return new { message = "User updated successfully" };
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
                    return new { message = "Invalid User ID" };

                SqlConnection cnn = new(connection);

                SqlCommand cmd = new("DELETE FROM Users WHERE UserID=@id", cnn);

                cmd.Parameters.AddWithValue("@id", id);

                cnn.Open();
                cmd.ExecuteNonQuery();
                cnn.Close();

                return new { message = "User deleted successfully" };
            }
            catch (Exception ex)
            {
                return new { message = ex.Message };
            }
        }

        // SEARCH
        public object Search(string name)
        {
            List<Users> list = new();

            SqlConnection cnn = new(connection);

            SqlCommand cmd = new(
                "SELECT * FROM Users WHERE FullName LIKE '%' + @name + '%'",
                cnn);

            cmd.Parameters.AddWithValue("@name", name);

            cnn.Open();

            SqlDataReader dr = cmd.ExecuteReader();

            while (dr.Read())
            {
                list.Add(new Users
                {
                    UserID = Convert.ToInt32(dr["UserID"]),
                    FullName = dr["FullName"].ToString(),
                    Email = dr["Email"].ToString(),
                    PasswordHash = dr["PasswordHash"].ToString(),
                    Role = dr["Role"].ToString()
                });
            }

            cnn.Close();

            if (list.Count == 0)
                return new { message = "No records found" };

            return list;
        }
    }
}