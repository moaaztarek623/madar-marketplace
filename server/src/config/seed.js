const Brand = require("../models/brand.model");
const CarModel = require("../models/carModel.model");

const brands = require("../data/brands.json");
const carModels = require("../data/carModels.json");

const seed = async () => {
    try {
        await Brand.deleteMany({});
        await CarModel.deleteMany({});

        const insertedBrands = await Brand.insertMany(brands);

        const brandMap = {};

        insertedBrands.forEach((brand) => {
            brandMap[brand.slug] = brand._id;
        });

        const models = carModels.map((model) => ({
            name: model.name,
            slug: model.slug,
            brand: brandMap[model.brandSlug],
        }));

        await CarModel.insertMany(models);

        console.log(`Brands: ${insertedBrands.length}`);
        console.log(`Models: ${models.length}`);

        process.exit();
    } catch (err) {
        console.error(err);
        process.exit(1);
    }
};

module.exports = seed;