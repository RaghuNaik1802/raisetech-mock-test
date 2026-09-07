function Dashboard({
  onAdmin,
  onStudent
}) {

  return (

    <div className="dashboard-page">

      {/* =========================================
          DASHBOARD HEADER
      ========================================= */}

      <div className="dashboard-header">

        <div className="dashboard-logo">
          RT
        </div>

        <h1>
          RaiseTech
        </h1>

        <h2>
          Online Mock Test System
        </h2>

        <p>
          Select your login type to continue
        </p>

      </div>


      {/* =========================================
          DASHBOARD CARDS
      ========================================= */}

      <div className="dashboard-cards">


        {/* =======================================
            ADMIN CARD
        ======================================= */}

        <div className="dashboard-card admin-dashboard-card">

          <div className="dashboard-card-icon">
            👨‍💼
          </div>

          <h3>
            Admin
          </h3>

          <p>
            Manage question papers, upload PDFs,
            and manage mock tests.
          </p>

          <button
            onClick={onAdmin}
            className="dashboard-card-button"
          >

            Admin Login

          </button>

        </div>


        {/* =======================================
            STUDENT CARD
        ======================================= */}

        <div className="dashboard-card student-dashboard-card">

          <div className="dashboard-card-icon">
            👨‍🎓
          </div>

          <h3>
            Student
          </h3>

          <p>
            Login with your username and mobile
            number to attend the mock test.
          </p>

          <button
            onClick={onStudent}
            className="dashboard-card-button"
          >

            Student Login

          </button>

        </div>


      </div>


      {/* =========================================
          FOOTER
      ========================================= */}

      <div className="dashboard-footer">

        <p>
          RaiseTech Online Mock Test
        </p>

      </div>

    </div>

  );

}


export default Dashboard;