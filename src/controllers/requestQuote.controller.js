const requestQuoteService = require("../services/requestQuote.service");

const createRequestQuote = async (req, res, next) => {
  try {
    const quote = await requestQuoteService.createRequestQuote(req.body);
    return res.status(201).json({
      success: true,
      message: "Quote request submitted successfully",
      data: quote,
    });
  } catch (error) {
    next(error);
  }
};

const updateRequestQuote = async (req, res, next) => {
  try {
    const quote = await requestQuoteService.updateRequestQuote(req.params.id, req.body);
    return res.status(200).json({
      success: true,
      message: "Quote request updated successfully",
      data: quote,
    });
  } catch (error) {
    next(error);
  }
};

const deleteRequestQuote = async (req, res, next) => {
  try {
    await requestQuoteService.deleteRequestQuote(req.params.id);
    return res.status(200).json({
      success: true,
      message: "Quote request deleted successfully",
    });
  } catch (error) {
    next(error);
  }
};

const getAllRequestQuotes = async (req, res, next) => {
  try {
    const quotes = await requestQuoteService.getAllRequestQuotes(req.query);
    return res.status(200).json({
      success: true,
      message: "Quote requests fetched successfully",
      data: quotes,
    });
  } catch (error) {
    next(error);
  }
};

const getRequestQuoteById = async (req, res, next) => {
  try {
    const quote = await requestQuoteService.getRequestQuoteById(req.params.id);
    return res.status(200).json({
      success: true,
      message: "Quote request fetched successfully",
      data: quote,
    });
  } catch (error) {
    next(error);
  }
};

const changeRequestQuoteStatus = async (req, res, next) => {
  try {
    const quote = await requestQuoteService.changeRequestQuoteStatus(
      req.params.id,
      req.body.status
    );
    return res.status(200).json({
      success: true,
      message: "Quote request status updated successfully",
      data: quote,
    });
  } catch (error) {
    next(error);
  }
};

const getQuotesByProduct = async (req, res, next) => {
  try {
    const quotes = await requestQuoteService.getQuotesByProduct(req.params.productId);
    return res.status(200).json({
      success: true,
      message: "Quote requests fetched successfully",
      data: quotes,
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  createRequestQuote,
  updateRequestQuote,
  deleteRequestQuote,
  getAllRequestQuotes,
  getRequestQuoteById,
  changeRequestQuoteStatus,
  getQuotesByProduct,
};
