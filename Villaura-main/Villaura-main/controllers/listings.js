const Listing=require("../models/listing")



module.exports.index=async (req, res) => {
    const allListings = await Listing.find({});
    res.render("listings/index.ejs", { allListings });
}

module.exports.renderNewForm= (req, res) => {
   
    res.render("listings/new.ejs");
}

module.exports.showListing= async (req, res) => {
    const { id } = req.params;
    const listing = await Listing.findById(id).populate({path:"reviews",populate:{ path:"author"}}).populate("owner");
    
    if(!listing){
          req.flash("error","listed does not exist!");
          return res.redirect("/listings");
    }
    // if (!listing) throw new ExpressError(404, "Listing not found");
    res.render("listings/show.ejs", { listing });
}

module.exports.createListing=async (req, res) => {

        const query = req.body.listing.location;
      const apiKey = 'uSfRi1w3CVBM6lTlf5v4';
      const geoUrl = `https://api.maptiler.com/geocoding/${encodeURIComponent(query)}.json?key=${apiKey}&limit=1`;
      
   let response=await (await fetch(geoUrl)).json(); 
        // console.log(response.features[0].geometry);

    let url=req.file.path;
    let filename=req.file.filename;
    const newListing = new Listing(req.body.listing);
    newListing.owner=req.user._id;
    newListing.image={url,filename};
    newListing.geometry=response.features[0].geometry
    let saveee=await newListing.save();
    console.log(saveee);
    req.flash("success","new Listing created!");
    res.redirect("/listings");
}

module.exports.renderEditForm=async (req, res) => {
    const { id } = req.params;
    const listing = await Listing.findById(id);
     if(!listing){
          req.flash("error","listed does not exist!");
          return res.redirect("/listings");
    }
    // if (!listing) throw new ExpressError(404, "Listing not found");
      req.flash("success"," Listing successfully edited!");
    res.render("listings/edit.ejs", { listing });
}


module.exports.updateListing=async (req, res) => {
     let { id } = req.params;
    let listing=await Listing.findByIdAndUpdate(id, { ...req.body.listing });
    if(typeof  req.file !=="undefined"){

        let url=req.file.path;
        let filename=req.file.filename;
        listing.image={url,filename};
        await listing.save();
          
    }
    req.flash("success","new Listing updated!");
    res.redirect(`/listings/${id}`);
}

module.exports.destroyListing=async (req, res) => {
    const { id } = req.params;
    await Listing.findByIdAndDelete(id);
    
    req.flash("success","Listing deleted!");
    res.redirect("/listings");
}



