import express, { type Application, type Request, type Response } from "express";
import cors from "cors";
import cookieParser from "cookie-parser";
import { globalErrorHandler } from "./app/middlewares/globalErrorHandler";
import { notFound } from "./app/middlewares/notFound";
import config from "./app/config";
import { AuthRoutes } from "./app/modules/auth/auth.route";
import { TechnicianRoutes } from "./app/modules/technicianProfile/technician-profile.route";
import { ZoneRoutes } from "./app/modules/distributionInfrastructure/zone/zone.route";
import { SubstationRoutes } from "./app/modules/distributionInfrastructure/substation/substation.route";
import { FeederRoutes } from "./app/modules/distributionInfrastructure/feeder/feeder.route";
import { AreaRoutes } from "./app/modules/distributionInfrastructure/area/area.route";
import { OutageRoutes } from "./app/modules/outage/outage.route";
import { LoadSheddingRoutes } from "./app/modules/loadshedding/load-shedding.route";
import { PaymentRoutes } from "./app/modules/payment/payment.route";
import { PlannedOutageRoutes } from "./app/modules/planned-outage/planned-outage.route";
import { AdminRoutes } from "./app/modules/admin/admin.route";
import { AnalyticsRoutes } from "./app/modules/analytics/analytics.route";
import { ChatRoutes } from "./app/modules/chat/chat.route";
const app: Application = express();

//cors setup
app.use(
  cors({
    origin: config.cors_url,
    credentials: true,
  }),
);
//default middleware setup

app.use(express.json());
app.use(cookieParser());
app.use(express.urlencoded({ extended: true }));





//auth related route set

app.use("/api/v1/auth", AuthRoutes)


//technician profile


app.use("/api/v1/technician", TechnicianRoutes)


//infrastructre routes
app.use("/api/v1/zone", ZoneRoutes)
app.use("/api/v1/substation", SubstationRoutes)
app.use("/api/v1/feeder", FeederRoutes)
app.use("/api/v1/area", AreaRoutes)


//unexpected outage realted api
app.use("/api/v1/outage", OutageRoutes)

//load shedding related api
app.use("/api/v1/load-shedding", LoadSheddingRoutes)

//payment related api
app.use("/api/v1/payment", PaymentRoutes)

//planned outage related api
app.use("/api/v1/planned-outage", PlannedOutageRoutes)

//admin related api
app.use("/api/v1/admin", AdminRoutes)


//analytics report reated

app.use("/api/v1/analytics",AnalyticsRoutes)

//chat assistant
app.use("/api/v1/chat", ChatRoutes)



//default get
app.get("/", (req: Request, res: Response) => {
  res.send("Next level assignment 6 and Load Shedding & Power Management server is running");
});


app.use(globalErrorHandler);
app.use(notFound);




export default app;