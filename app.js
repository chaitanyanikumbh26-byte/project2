const express = require("express");
const app = express();
const mongoose = require("mongoose");
const Listing = require("./models/listing.js");
const Review = require("./models/review.js");
const path = require("path");
const method_override = require("method-override");
const ejsMate = require("ejs-mate");
const wrapAsync = require("./utils/wrapAsync.js");
const ExpressError = require("./utils/expressError.js");
const { listingSchema } = require("./schema.js");
const { reviewSchema } = require("./schema.js");

const listings = require("./routes/listing.js");

app.engine("ejs", ejsMate);
app.use(express.urlencoded({ extended: true }));
// Set EJS as the templating engine
app.set("view engine", "ejs");

// Join the current directory name with the 'views' folder
app.set("views", path.join(__dirname, "views"));
app.use(method_override("_method"));

// 3. Set the public folder path for static files (CSS, images, etc.)

app.use(express.static(path.join(__dirname, "public")));

let MONGOOSE_URL = "mongodb://127.0.0.1:27017/wanderlust";
main().catch((err) => console.log(err));

async function main() {
  await mongoose.connect(MONGOOSE_URL);
  console.log("connect to monogo");
}

app.get("/", (req, res) => {
  console.log("connected");
  res.send("working");
});

const validateReview = (req, res, next) => {
  let { error } = reviewSchema.validate(req.body);
  if (error) {
    let errMsg = error.details.map((el) => el.message).join(",");
    throw new ExpressError(400, errMsg);
  } else {
    next();
  }
};

app.use("/listings", listings);

// Delete Review Route
app.delete("/listings/:id/reviews/:reviewId", async (req, res) => {
  let { id, reviewId } = req.params;

  // Remove the review ID from the listing's 'reviews' array using $pull
  await Listing.findByIdAndUpdate(id, { $pull: { reviews: reviewId } });

  // Delete the review document itself from the Reviews collection
  await Review.findByIdAndDelete(reviewId);

  res.redirect(`/listings/${id}`);
});

//  Reviews Post Route
app.post(
  "/listings/:id/reviews",
  validateReview,
  wrapAsync(async (req, res) => {
    let listing = await Listing.findById(req.params.id);
    let newReview = new Review(req.body.review);

    listing.reviews.push(newReview);

    await newReview.save();
    await listing.save();
    res.redirect(`/listings/${listing._id}`);
  }),
);

app.use((req, res, next) => {
  next(new ExpressError(404, "Page Not Found"));
});
app.use((err, req, res, next) => {
  console.log(err);

  let { statusCode = 500, message = "Something went wrong" } = err;

  res.status(statusCode).render("listings/error.ejs", { message });
});

app.listen(8080, () => {
  console.log("working");
});
