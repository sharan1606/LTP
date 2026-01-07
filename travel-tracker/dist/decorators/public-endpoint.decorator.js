"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.PublicEndpoint = exports.IS_PUBLIC_KEY = void 0;
const common_1 = require("@nestjs/common");
exports.IS_PUBLIC_KEY = 'isPublic';
const PublicEndpoint = () => (0, common_1.SetMetadata)(exports.IS_PUBLIC_KEY, true);
exports.PublicEndpoint = PublicEndpoint;
//# sourceMappingURL=public-endpoint.decorator.js.map