import { isValidObjectId } from "mongoose";
import { successRes } from "../utils/success-response.js";
import { errorRes } from "../utils/error-response.js";
import { createError, ERRORS } from "../utils/ApiError.js";

export class BaseController {
    constructor(model, populate = []) {
        this.model = model;
        this.populate = populate;
    }

    // POST /
    create = async (req, res) => {
        try {
            const data = await this.model.create(req.body);
            return successRes(res, data, 201);
        } catch (error) {
            return errorRes(res, error);
        }
    };

    // GET /
    findAll = async (req, res) => {
        try {
            let query = this.model.find();
            for (const field of this.populate) {
                query = query.populate(field);
            }
            const data = await query;
            return successRes(res, data);
        } catch (error) {
            return errorRes(res, error);
        }
    };

    // GET /:id
    findById = async (req, res) => {
        try {
            const data = await this.checkById(req.params?.id);
            return successRes(res, data);
        } catch (error) {
            return errorRes(res, error);
        }
    };

    // PUT /:id
    update = async (req, res) => {
        try {
            const id = req.params?.id;
            await this.checkById(id);
            const data = await this.model.findByIdAndUpdate(id, req.body, { new: true });
            return successRes(res, data);
        } catch (error) {
            return errorRes(res, error);
        }
    };

    // DELETE /:id
    delete = async (req, res) => {
        try {
            const id = req.params?.id;
            await this.checkById(id);
            await this.model.findByIdAndDelete(id);
            return successRes(res, {});
        } catch (error) {
            return errorRes(res, error);
        }
    };

    checkById = async (id) => {
        if (!isValidObjectId(id)) {
            throw createError(ERRORS.INVALID_ID);
        }
        let query = this.model.findById(id);
        for (const field of this.populate) {
            query = query.populate(field);
        }
        const data = await query;
        if (!data) {
            throw createError(ERRORS.NOT_FOUND);
        }
        return data;
    };
}