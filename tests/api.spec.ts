import { expect, request, test } from "@playwright/test";

test.skip("Post Functionality", async ({ request }) => {
  const data = await request.post(
    "https://api.eventhub.rahulshettyacademy.com/api/auth/login",
    {
      data: {
        email: "admin@gmail.com",
        password: "Admin@12345",
      },
    },
  );
  const response = await data.json();
  console.log(response);
  console.log("Token:", response.token);
  console.log("email_id:", response.user.email);
  await expect(response.user.email).toEqual("admin");
});
test("Create An Event", async ({ request }) => {
  const data = await request.post(
    "https://api.eventhub.rahulshettyacademy.com/api/events",
    {
      data: {
        title: "Tests",
        description: "TRests",
        category: "Conference",
        venue: "Testse",
        city: "Tests",
        eventDate: "2026-12-19T11:59:00.000Z",
        price: 110.86,
        totalSeats: 500,
        imageUrl: "https://www.google.com",
      },
      headers: {
        Authorization:
          "Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VySWQiOjIxNzAsImVtYWlsIjoiYWRtaW5AZ21haWwuY29tIiwiaWF0IjoxNzk3NDIxODI1LCJleHAiOjE3OTgwMjY2MjV9.lJoTNHei5qmGjLrJ_y2O6aloT61K1qLfErLGfMmR_oM",
      },
    },
  );
  const response = await data.json()
  console.log(response)
  console.log("Description:",response.data.description)
  await expect(response.data.city).toEqual("Tests")
});
