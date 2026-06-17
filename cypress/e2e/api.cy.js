/// <reference types="cypress" />

describe("API Tests (reqres.in)", { tags: ["api", "regression"] }, () => {
  const apiUrl = "https://reqres.in/api";

  context("GET Requests", () => {
    it("should get a list of users successfully", () => {
      cy.request("GET", `${apiUrl}/users?page=1`).then((response) => {
        expect(response.status).to.eq(200);
        expect(response.body).to.have.property("data").and.be.an("array");
        expect(response.body.data).to.have.length.greaterThan(0);
        expect(response.body).to.have.property("page", 1);
      });
    });

    it("should get a single user by id", () => {
      cy.request("GET", `${apiUrl}/users/2`).then((response) => {
        expect(response.status).to.eq(200);
        expect(response.body.data).to.have.property("id", 2);
        expect(response.body.data).to.have.property("email");
        expect(response.body.data).to.have.property("first_name");
      });
    });

    it("should return 404 for non-existent user", () => {
      cy.request({ url: `${apiUrl}/users/999`, failOnStatusCode: false }).then(
        (response) => {
          expect(response.status).to.eq(404);
        }
      );
    });

    it("should get list of resources", () => {
      cy.request("GET", `${apiUrl}/unknown`).then((response) => {
        expect(response.status).to.eq(200);
        expect(response.body.data).to.be.an("array");
      });
    });
  });

  context("POST Requests", () => {
    it("should create a new user", () => {
      const newUser = { name: "John Doe", job: "QA Engineer" };
      cy.request("POST", `${apiUrl}/users`, newUser).then((response) => {
        expect(response.status).to.eq(201);
        expect(response.body).to.have.property("name", newUser.name);
        expect(response.body).to.have.property("job", newUser.job);
        expect(response.body).to.have.property("id");
        expect(response.body).to.have.property("createdAt");
      });
    });

    it("should register a user successfully", () => {
      const credentials = { email: "eve.holt@reqres.in", password: "pistol" };
      cy.request("POST", `${apiUrl}/register`, credentials).then((response) => {
        expect(response.status).to.eq(200);
        expect(response.body).to.have.property("id");
        expect(response.body).to.have.property("token");
      });
    });

    it("should fail registration without password", () => {
      cy.request({
        method: "POST",
        url: `${apiUrl}/register`,
        body: { email: "sydney@fife" },
        failOnStatusCode: false,
      }).then((response) => {
        expect(response.status).to.eq(400);
        expect(response.body).to.have.property("error", "Missing password");
      });
    });

    it("should login successfully via API", () => {
      const credentials = { email: "eve.holt@reqres.in", password: "cityslicka" };
      cy.request("POST", `${apiUrl}/login`, credentials).then((response) => {
        expect(response.status).to.eq(200);
        expect(response.body).to.have.property("token");
      });
    });
  });

  context("PUT / PATCH Requests", () => {
    it("should update a user with PUT", () => {
      const updatedUser = { name: "Jane Doe", job: "Senior QA" };
      cy.request("PUT", `${apiUrl}/users/2`, updatedUser).then((response) => {
        expect(response.status).to.eq(200);
        expect(response.body).to.have.property("name", updatedUser.name);
        expect(response.body).to.have.property("job", updatedUser.job);
        expect(response.body).to.have.property("updatedAt");
      });
    });

    it("should patch a user with PATCH", () => {
      const patch = { job: "Lead QA" };
      cy.request("PATCH", `${apiUrl}/users/2`, patch).then((response) => {
        expect(response.status).to.eq(200);
        expect(response.body).to.have.property("job", patch.job);
        expect(response.body).to.have.property("updatedAt");
      });
    });
  });

  context("DELETE Requests", () => {
    it("should delete a user", () => {
      cy.request("DELETE", `${apiUrl}/users/2`).then((response) => {
        expect(response.status).to.eq(204);
      });
    });
  });

  context("Response Schema Validation", () => {
    it("should validate user list response structure", () => {
      cy.request("GET", `${apiUrl}/users?page=1`).then((response) => {
        expect(response.body).to.have.all.keys(
          "page",
          "per_page",
          "total",
          "total_pages",
          "data",
          "support"
        );
        response.body.data.forEach((user) => {
          expect(user).to.have.all.keys("id", "email", "first_name", "last_name", "avatar");
        });
      });
    });
  });
});
