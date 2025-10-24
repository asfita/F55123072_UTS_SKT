import grpc from "@grpc/grpc-js";
import protoLoader from "@grpc/proto-loader";

const PROTO_PATH = "./geometry.proto";
const grpcObject = grpc.loadPackageDefinition(packageDef).proto;

function luasPersegi(call, callback) {
    const { sisi } = call.request;
    const luas = sisi * sisi;
    callback(null, { luas });
}

function luasPersegiPanjang(call, callback) {
    const { panjang, lebar } = call.request;
    const luas = panjang * lebar;
    callback(null, { luas });
}

function luasSegitiga(call, callback) {
    const { alas, tinggi } = call.request;
    const luas = 0.5 * alas * tinggi;
    callback(null, { luas });
}

function luasLingkaran(call, callback) {
    const { jari_jari } = call.request;
    const luas = Math.PI * jari_jari * jari_jari;
    callback(null, { luas });
}

const server = new grpc.Server();
server.addService(grpcObject.Geometry.service, {

}