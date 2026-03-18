import { HttpResponse } from "../models/http-response-model";

export const ok = async (data: any): Promise<HttpResponse> => {
    return Promise.resolve({
        statusCode: 200,
        body: data,
    });
};

export const noContent = async (): Promise<HttpResponse> => {
    return Promise.resolve({
        statusCode: 204,
        body: null,
    });
}

export const badRequest = async (): Promise<HttpResponse> => {
    return Promise.resolve({
        statusCode: 400,
        body: null,
    });
}

export const created = async (): Promise<HttpResponse> => {
    return Promise.resolve({
        statusCode: 201,
        body: {message: "successful"},
    });
}
