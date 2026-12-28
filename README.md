# 🌍 Wanderlust – Travel & Stay Discovery Platform

Wanderlust is a full-stack web application that allows users to explore travel destinations, discover places to stay, and share their experiences through reviews.

The project focuses on building a dynamic travel listing platform with CRUD operations, database management, server-side rendering, and data validation.

## 🚀 Features

- **Explore Listings:** Browse available travel stays and destinations.
- **Create Listings:** Add new property listings with relevant details.
- **Edit Listings:** Update existing listing information.
- **Delete Listings:** Remove listings when they are no longer needed.
- **Review System:** Users can add reviews to listings.
- **Delete Reviews:** Remove existing reviews.
- **Database Integration:** Store and manage listings and reviews using MongoDB.
- **Form Validation:** Validate user-submitted data using Joi.
- **Error Handling:** Handle application errors using custom error-handling middleware.



## 📸 Screenshots

### Home Page
![Home Page](screenshots/home.png)

### Listings Page
![Listings](screenshots/listing.png)

<!-- ### Listing Details
![Listing Details](screenshots/listing-details.png)

### Add New Listing
![Add Listing](screenshots/add-listing.png) -->

## 🛠️ Tech Stack

**Frontend**
- HTML5
- CSS3
- JavaScript
- EJS (Embedded JavaScript Templates)
- Bootstrap (if used in your project)

**Backend**
- Node.js
- Express.js

**Database**
- MongoDB
- Mongoose

**Other Tools & Libraries**
- Joi – Data validation
- Method-Override – Support HTTP PUT and DELETE methods
- EJS-Mate – Template layouts
- Git & GitHub – Version control

## 📂 Project Structure

```text
Wanderlust/
│
├── models/
│   ├── listing.js
│   └── review.js
│
├── routes/
│   ├── listing.js
│   └── review.js
│
├── views/
│   ├── listings/
│   └── includes/
│
├── public/
│   ├── css/
│   └── js/
│
├── app.js
├── schema.js
├── package.json
├── package-lock.json
└── README.md
```

## ⚙️ Installation & Setup

Follow these steps to run the project locally.

**1. Clone the repository**

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
```

**2. Navigate to the project directory**

```bash
cd Wanderlust
```

**3. Install dependencies**

```bash
npm install
```

**4. Start MongoDB**

Make sure MongoDB is running locally.

**5. Configure the database**

The application uses the following MongoDB connection:

```javascript
mongodb://127.0.0.1:27017/wanderlust
```

**6. Run the application**

```bash
node app.js
```

**7. Open in browser**

```text
http://localhost:8080
```

Check your application configuration if your server uses a different port.

## 🧠 Key Learning Outcomes

While developing Wanderlust, I gained practical experience in:

- Building RESTful routes using Express.js.
- Implementing CRUD operations.
- Connecting Node.js applications with MongoDB.
- Creating and managing database relationships between listings and reviews.
- Working with EJS templates and reusable layouts.
- Implementing server-side validation using Joi.
- Handling errors through custom middleware.
- Organizing backend code using routes and models.

## 🔮 Future Improvements

- User authentication and authorization.
- Image upload and cloud storage integration.
- Interactive maps for discovering locations.
- Advanced search and filtering.
- Responsive UI improvements.

## 👨‍💻 Author

**Chaitanya**

Computer Science Engineering Student | Full-Stack Developer

Interested in building practical web applications and learning modern software development technologies.

---

⭐ If you find this project interesting, feel free to explore the repository and share your feedback.