
const { products } = require('../models/product');

// filter product
const getProductStats = async (req, res) => {
    try {

        const result = await products.aggregate([
            {
                // this is first condition 
                $match: {
                    inStock: true,
                    price: {
                        // greater than equal to
                        $gte: 400,
                    }
                },

                // now i want to find average of filter item 
                // find by $match and thos category, 


            },
            // this is second condition,
            // this $group, make all result into one group
        //     {

        //         $group: {
        //             // those category names,
        //             _id: "$category",
        //             averagePrice: {
        //                 $avg: "$price",// fing sum the, fing its average
        //             },
        //             numOfItemFound: {
        //                 $sum: 1,
        //             }
        //         }

        //     }
        ]);

        res.status(201).json({
            message: "Successfully filter the products",
            status: "success",
            success: true,
            totalFilterProductsFound: result.length,
            dataBasedOnPrice: result,
            // dataBasedOnTwoConditionGroupedData: resultFilter,
        });
    }
    catch (err) {
        res.status(500).json({
            message: err,
            status: "error",
            success: false,
        });
    }
}

const getProductAnalysis = async(req, res)=>{
    try{
        const result = await products.aggregate([
                {
                    $match:{
                        // category:"$category",
                        inStock:true,
                        category:"electronics",
                        price:{
                            $gte: 30000,
                        }
                    }
                },
                {
                    $group:{
                        _id:"$category",
                        totalProduct:{
                            $sum:1,
                        },
                        sum:{
                            $sum:"$price",
                        },
                        average:{
                            $avg:"$price",
                        },
                        min:{
                            $min:"$price",
                        },
                        max:{
                            $max:"$price",
                        },
                    }
                },
                // now get filter and grouped objed data,
                // if we want to excluded, or hide th one of the finl from user
                // like we want to hide id from user, so we use--$project, 0 for
                // hide, 1 for show

                {
                    $project:{
                        _id:0,// hide
                        totalProduct:1,// show
                        sum:1,
                        average:1,
                        min:1,
                        max:1,
                        priceDifferenceOfMinandMax:{
                            $subtract:["$max", "$min"],
                        },
                    }
                },
        ]);

        res.status(200).json({
            message:`Successfully ${result.length} product found`,
            status:"success",
            success:true,
            data:result,
        });
    }
    catch(err){
        res.status(500).json({
            message:err,
            status:"error",
            success:false,
        });
    }
}

const insertSampleProducts = async (req, res) => {
    try {
        const sampleProducts = [{
            name: "Fridge",
            category: "electronics",
            price: 15000,
            inStock: true,
            tags: ["kitchen", "tech"],
        }, {
            name: "Air conditioner",
            category: "electronics",
            price: 35000,
            inStock: true,
            tags: ["home", "tech"],
        }, {
            name: "Dish washer",
            category: "electronics",
            price: 90,
            inStock: true,
            tags: ["kitchen", "tech"],
        }, {
            name: "Speaker",
            category: "electronics",
            price: 50,
            inStock: true,
            tags: ["music", "tech"],
        }, {
            name: "LED",
            category: "electronics",
            price: 29,
            inStock: true,
            tags: ["room", "tech", "entertailment"],
        }, {
            name: "Laptop",
            category: "electronics",
            price: 350,
            inStock: true,
            tags: ["tech"],
        }, {
            name: "Cooler",
            category: "electronics",
            price: 90,
            isStack: true,
            tags: ["home", "tech"],
        },]

        // previously we use products.create(req.body),
        // but here we insert multiple cell in mongodb so
        // we used insertMany

        // const result = await products.insertMany(sampleProducts);
        const result = await products.insertMany(sampleProducts);

        res.status(200).json({
            status: 'success',
            success: true,
            data: `Successfully push ${result.length} products`,
        })
    }

    catch (err) {
        console.log("error:", err);
        res.status(500).json({
            message: err.message,
            status: "error",
            success: false,
        });
    }
}

module.exports = {
    insertSampleProducts,
    getProductStats,
    getProductAnalysis
}

