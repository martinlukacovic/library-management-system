"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.ReaderModule = void 0;
const common_1 = require("@nestjs/common");
const reader_service_1 = require("./reader.service");
const reader_controller_1 = require("./reader.controller");
let ReaderModule = class ReaderModule {
};
exports.ReaderModule = ReaderModule;
exports.ReaderModule = ReaderModule = __decorate([
    (0, common_1.Module)({
        providers: [reader_service_1.ReaderService],
        controllers: [reader_controller_1.ReaderController],
    })
], ReaderModule);
//# sourceMappingURL=reader.module.js.map