const express = require("express");
const cors = require("cors");
const helmet = require("helmet");
const morgan = require("morgan");

const { UPLOADS_ROOT } = require("./middlewares/upload");
const errorHandler = require("./middlewares/errorHandler");

// Route imports
const adminRoutes = require("./routes/admin.routes");
const productCategoryRoutes = require("./routes/productCategory.routes");
const productTypeRoutes = require("./routes/productType.routes");
const productRoutes = require("./routes/product.routes");
const requestQuoteRoutes = require("./routes/requestQuote.routes");
const blogCategoryRoutes = require("./routes/blogCategory.routes");
const blogRoutes = require("./routes/blog.routes");
const teamMemberRoutes = require("./routes/teamMember.routes");
const contactUsRoutes = require("./routes/contactUs.routes");

const app = express();

// Security & utility middlewares
app.use(helmet());
app.use(cors());
app.use(express.json({ limit: "12mb" }));
app.use(express.urlencoded({ extended: true, limit: "12mb" }));

// Static file serving for uploads
// Accessible at: http://localhost:5000/uploads/products/categories/image.jpg
app.use("/uploads", express.static(UPLOADS_ROOT, {
  setHeaders: (res) => {
    res.setHeader("Access-Control-Allow-Origin", "*");
    res.setHeader("Cross-Origin-Resource-Policy", "cross-origin");
  },
}));

app.use(morgan("combined"));

// API Routes
app.use("/api/admin", adminRoutes);
app.use("/api/product-categories", productCategoryRoutes);
app.use("/api/product-types", productTypeRoutes);
app.use("/api/products", productRoutes);
app.use("/api/request-quotes", requestQuoteRoutes);
app.use("/api/blog-categories", blogCategoryRoutes);
app.use("/api/blogs", blogRoutes);
app.use("/api/team-members", teamMemberRoutes);
app.use("/api/contact-us", contactUsRoutes);

// Health check
app.get("/", (req, res) => {
  res.status(200).json({
    success: true,
    message: "Seeds & Grains Export API is running",
  });
});

// 404 handler
app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: "Route not found",
  });
});

// Global error handler
app.use(errorHandler);

module.exports = app;
