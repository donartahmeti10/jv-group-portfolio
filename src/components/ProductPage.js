import React, { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { FormattedMessage } from "react-intl";

const logoWhite = "data:image/svg+xml,%3Csvg%20xmlns=%22http://www.w3.org/2000/svg%22%20viewBox=%220%200%20320%20180%22%3E%3Crect%20width=%22320%22%20height=%22180%22%20fill=%22%23e2e8f0%22/%3E%3C/svg%3E";
const logoRed = "data:image/svg+xml,%3Csvg%20xmlns=%22http://www.w3.org/2000/svg%22%20viewBox=%220%200%20320%20180%22%3E%3Crect%20width=%22320%22%20height=%22180%22%20fill=%22%23e2e8f0%22/%3E%3C/svg%3E";
const logoWhite1 = "data:image/svg+xml,%3Csvg%20xmlns=%22http://www.w3.org/2000/svg%22%20viewBox=%220%200%20320%20180%22%3E%3Crect%20width=%22320%22%20height=%22180%22%20fill=%22%23e2e8f0%22/%3E%3C/svg%3E";
const heroImg = "data:image/svg+xml,%3Csvg%20xmlns=%22http://www.w3.org/2000/svg%22%20viewBox=%220%200%20320%20180%22%3E%3Crect%20width=%22320%22%20height=%22180%22%20fill=%22%23e2e8f0%22/%3E%3C/svg%3E";

const panel1 = "data:image/svg+xml,%3Csvg%20xmlns=%22http://www.w3.org/2000/svg%22%20viewBox=%220%200%20320%20180%22%3E%3Crect%20width=%22320%22%20height=%22180%22%20fill=%22%23e2e8f0%22/%3E%3C/svg%3E";
const panel2 = "data:image/svg+xml,%3Csvg%20xmlns=%22http://www.w3.org/2000/svg%22%20viewBox=%220%200%20320%20180%22%3E%3Crect%20width=%22320%22%20height=%22180%22%20fill=%22%23e2e8f0%22/%3E%3C/svg%3E";
const panel3 = "data:image/svg+xml,%3Csvg%20xmlns=%22http://www.w3.org/2000/svg%22%20viewBox=%220%200%20320%20180%22%3E%3Crect%20width=%22320%22%20height=%22180%22%20fill=%22%23e2e8f0%22/%3E%3C/svg%3E";
const panel4 = "data:image/svg+xml,%3Csvg%20xmlns=%22http://www.w3.org/2000/svg%22%20viewBox=%220%200%20320%20180%22%3E%3Crect%20width=%22320%22%20height=%22180%22%20fill=%22%23e2e8f0%22/%3E%3C/svg%3E";
const panel5 = "data:image/svg+xml,%3Csvg%20xmlns=%22http://www.w3.org/2000/svg%22%20viewBox=%220%200%20320%20180%22%3E%3Crect%20width=%22320%22%20height=%22180%22%20fill=%22%23e2e8f0%22/%3E%3C/svg%3E";
const panel6 = "data:image/svg+xml,%3Csvg%20xmlns=%22http://www.w3.org/2000/svg%22%20viewBox=%220%200%20320%20180%22%3E%3Crect%20width=%22320%22%20height=%22180%22%20fill=%22%23e2e8f0%22/%3E%3C/svg%3E";
const panel7 = "data:image/svg+xml,%3Csvg%20xmlns=%22http://www.w3.org/2000/svg%22%20viewBox=%220%200%20320%20180%22%3E%3Crect%20width=%22320%22%20height=%22180%22%20fill=%22%23e2e8f0%22/%3E%3C/svg%3E";
const panel8 = "data:image/svg+xml,%3Csvg%20xmlns=%22http://www.w3.org/2000/svg%22%20viewBox=%220%200%20320%20180%22%3E%3Crect%20width=%22320%22%20height=%22180%22%20fill=%22%23e2e8f0%22/%3E%3C/svg%3E";
const panel9 = "data:image/svg+xml,%3Csvg%20xmlns=%22http://www.w3.org/2000/svg%22%20viewBox=%220%200%20320%20180%22%3E%3Crect%20width=%22320%22%20height=%22180%22%20fill=%22%23e2e8f0%22/%3E%3C/svg%3E";
const panel10 = "data:image/svg+xml,%3Csvg%20xmlns=%22http://www.w3.org/2000/svg%22%20viewBox=%220%200%20320%20180%22%3E%3Crect%20width=%22320%22%20height=%22180%22%20fill=%22%23e2e8f0%22/%3E%3C/svg%3E";
const panel11 = "data:image/svg+xml,%3Csvg%20xmlns=%22http://www.w3.org/2000/svg%22%20viewBox=%220%200%20320%20180%22%3E%3Crect%20width=%22320%22%20height=%22180%22%20fill=%22%23e2e8f0%22/%3E%3C/svg%3E";
const panel12 = "data:image/svg+xml,%3Csvg%20xmlns=%22http://www.w3.org/2000/svg%22%20viewBox=%220%200%20320%20180%22%3E%3Crect%20width=%22320%22%20height=%22180%22%20fill=%22%23e2e8f0%22/%3E%3C/svg%3E";
const panel13 = "data:image/svg+xml,%3Csvg%20xmlns=%22http://www.w3.org/2000/svg%22%20viewBox=%220%200%20320%20180%22%3E%3Crect%20width=%22320%22%20height=%22180%22%20fill=%22%23e2e8f0%22/%3E%3C/svg%3E";
const panel14 = "data:image/svg+xml,%3Csvg%20xmlns=%22http://www.w3.org/2000/svg%22%20viewBox=%220%200%20320%20180%22%3E%3Crect%20width=%22320%22%20height=%22180%22%20fill=%22%23e2e8f0%22/%3E%3C/svg%3E";
const panel15 = "data:image/svg+xml,%3Csvg%20xmlns=%22http://www.w3.org/2000/svg%22%20viewBox=%220%200%20320%20180%22%3E%3Crect%20width=%22320%22%20height=%22180%22%20fill=%22%23e2e8f0%22/%3E%3C/svg%3E";
const panel16 = "data:image/svg+xml,%3Csvg%20xmlns=%22http://www.w3.org/2000/svg%22%20viewBox=%220%200%20320%20180%22%3E%3Crect%20width=%22320%22%20height=%22180%22%20fill=%22%23e2e8f0%22/%3E%3C/svg%3E";
const panel17 = "data:image/svg+xml,%3Csvg%20xmlns=%22http://www.w3.org/2000/svg%22%20viewBox=%220%200%20320%20180%22%3E%3Crect%20width=%22320%22%20height=%22180%22%20fill=%22%23e2e8f0%22/%3E%3C/svg%3E";
const panel18 = "data:image/svg+xml,%3Csvg%20xmlns=%22http://www.w3.org/2000/svg%22%20viewBox=%220%200%20320%20180%22%3E%3Crect%20width=%22320%22%20height=%22180%22%20fill=%22%23e2e8f0%22/%3E%3C/svg%3E";
const panel19 = "data:image/svg+xml,%3Csvg%20xmlns=%22http://www.w3.org/2000/svg%22%20viewBox=%220%200%20320%20180%22%3E%3Crect%20width=%22320%22%20height=%22180%22%20fill=%22%23e2e8f0%22/%3E%3C/svg%3E";
const panel20 = "data:image/svg+xml,%3Csvg%20xmlns=%22http://www.w3.org/2000/svg%22%20viewBox=%220%200%20320%20180%22%3E%3Crect%20width=%22320%22%20height=%22180%22%20fill=%22%23e2e8f0%22/%3E%3C/svg%3E";
const panel21 = "data:image/svg+xml,%3Csvg%20xmlns=%22http://www.w3.org/2000/svg%22%20viewBox=%220%200%20320%20180%22%3E%3Crect%20width=%22320%22%20height=%22180%22%20fill=%22%23e2e8f0%22/%3E%3C/svg%3E";
const panel22 = "data:image/svg+xml,%3Csvg%20xmlns=%22http://www.w3.org/2000/svg%22%20viewBox=%220%200%20320%20180%22%3E%3Crect%20width=%22320%22%20height=%22180%22%20fill=%22%23e2e8f0%22/%3E%3C/svg%3E";

const inv1 = "data:image/svg+xml,%3Csvg%20xmlns=%22http://www.w3.org/2000/svg%22%20viewBox=%220%200%20320%20180%22%3E%3Crect%20width=%22320%22%20height=%22180%22%20fill=%22%23e2e8f0%22/%3E%3C/svg%3E";
const inv2 = "data:image/svg+xml,%3Csvg%20xmlns=%22http://www.w3.org/2000/svg%22%20viewBox=%220%200%20320%20180%22%3E%3Crect%20width=%22320%22%20height=%22180%22%20fill=%22%23e2e8f0%22/%3E%3C/svg%3E";
const inv3 = "data:image/svg+xml,%3Csvg%20xmlns=%22http://www.w3.org/2000/svg%22%20viewBox=%220%200%20320%20180%22%3E%3Crect%20width=%22320%22%20height=%22180%22%20fill=%22%23e2e8f0%22/%3E%3C/svg%3E";
const inv4 = "data:image/svg+xml,%3Csvg%20xmlns=%22http://www.w3.org/2000/svg%22%20viewBox=%220%200%20320%20180%22%3E%3Crect%20width=%22320%22%20height=%22180%22%20fill=%22%23e2e8f0%22/%3E%3C/svg%3E";
const inv5 = "data:image/svg+xml,%3Csvg%20xmlns=%22http://www.w3.org/2000/svg%22%20viewBox=%220%200%20320%20180%22%3E%3Crect%20width=%22320%22%20height=%22180%22%20fill=%22%23e2e8f0%22/%3E%3C/svg%3E";
const inv6 = "data:image/svg+xml,%3Csvg%20xmlns=%22http://www.w3.org/2000/svg%22%20viewBox=%220%200%20320%20180%22%3E%3Crect%20width=%22320%22%20height=%22180%22%20fill=%22%23e2e8f0%22/%3E%3C/svg%3E";
const inv7 = "data:image/svg+xml,%3Csvg%20xmlns=%22http://www.w3.org/2000/svg%22%20viewBox=%220%200%20320%20180%22%3E%3Crect%20width=%22320%22%20height=%22180%22%20fill=%22%23e2e8f0%22/%3E%3C/svg%3E";
const inv8 = "data:image/svg+xml,%3Csvg%20xmlns=%22http://www.w3.org/2000/svg%22%20viewBox=%220%200%20320%20180%22%3E%3Crect%20width=%22320%22%20height=%22180%22%20fill=%22%23e2e8f0%22/%3E%3C/svg%3E";
const inv9 = "data:image/svg+xml,%3Csvg%20xmlns=%22http://www.w3.org/2000/svg%22%20viewBox=%220%200%20320%20180%22%3E%3Crect%20width=%22320%22%20height=%22180%22%20fill=%22%23e2e8f0%22/%3E%3C/svg%3E";
const inv10 = "data:image/svg+xml,%3Csvg%20xmlns=%22http://www.w3.org/2000/svg%22%20viewBox=%220%200%20320%20180%22%3E%3Crect%20width=%22320%22%20height=%22180%22%20fill=%22%23e2e8f0%22/%3E%3C/svg%3E";
const inv11 = "data:image/svg+xml,%3Csvg%20xmlns=%22http://www.w3.org/2000/svg%22%20viewBox=%220%200%20320%20180%22%3E%3Crect%20width=%22320%22%20height=%22180%22%20fill=%22%23e2e8f0%22/%3E%3C/svg%3E";
const inv12 = "data:image/svg+xml,%3Csvg%20xmlns=%22http://www.w3.org/2000/svg%22%20viewBox=%220%200%20320%20180%22%3E%3Crect%20width=%22320%22%20height=%22180%22%20fill=%22%23e2e8f0%22/%3E%3C/svg%3E";
const inv13 = "data:image/svg+xml,%3Csvg%20xmlns=%22http://www.w3.org/2000/svg%22%20viewBox=%220%200%20320%20180%22%3E%3Crect%20width=%22320%22%20height=%22180%22%20fill=%22%23e2e8f0%22/%3E%3C/svg%3E";
const inv14 = "data:image/svg+xml,%3Csvg%20xmlns=%22http://www.w3.org/2000/svg%22%20viewBox=%220%200%20320%20180%22%3E%3Crect%20width=%22320%22%20height=%22180%22%20fill=%22%23e2e8f0%22/%3E%3C/svg%3E";
const inv15 = "data:image/svg+xml,%3Csvg%20xmlns=%22http://www.w3.org/2000/svg%22%20viewBox=%220%200%20320%20180%22%3E%3Crect%20width=%22320%22%20height=%22180%22%20fill=%22%23e2e8f0%22/%3E%3C/svg%3E";
const inv16 = "data:image/svg+xml,%3Csvg%20xmlns=%22http://www.w3.org/2000/svg%22%20viewBox=%220%200%20320%20180%22%3E%3Crect%20width=%22320%22%20height=%22180%22%20fill=%22%23e2e8f0%22/%3E%3C/svg%3E";
const inv17 = "data:image/svg+xml,%3Csvg%20xmlns=%22http://www.w3.org/2000/svg%22%20viewBox=%220%200%20320%20180%22%3E%3Crect%20width=%22320%22%20height=%22180%22%20fill=%22%23e2e8f0%22/%3E%3C/svg%3E";
const inv18 = "data:image/svg+xml,%3Csvg%20xmlns=%22http://www.w3.org/2000/svg%22%20viewBox=%220%200%20320%20180%22%3E%3Crect%20width=%22320%22%20height=%22180%22%20fill=%22%23e2e8f0%22/%3E%3C/svg%3E";
const inv19 = "data:image/svg+xml,%3Csvg%20xmlns=%22http://www.w3.org/2000/svg%22%20viewBox=%220%200%20320%20180%22%3E%3Crect%20width=%22320%22%20height=%22180%22%20fill=%22%23e2e8f0%22/%3E%3C/svg%3E";
const inv20 = "data:image/svg+xml,%3Csvg%20xmlns=%22http://www.w3.org/2000/svg%22%20viewBox=%220%200%20320%20180%22%3E%3Crect%20width=%22320%22%20height=%22180%22%20fill=%22%23e2e8f0%22/%3E%3C/svg%3E";
const inv21 = "data:image/svg+xml,%3Csvg%20xmlns=%22http://www.w3.org/2000/svg%22%20viewBox=%220%200%20320%20180%22%3E%3Crect%20width=%22320%22%20height=%22180%22%20fill=%22%23e2e8f0%22/%3E%3C/svg%3E";
const inv22 = "data:image/svg+xml,%3Csvg%20xmlns=%22http://www.w3.org/2000/svg%22%20viewBox=%220%200%20320%20180%22%3E%3Crect%20width=%22320%22%20height=%22180%22%20fill=%22%23e2e8f0%22/%3E%3C/svg%3E";
const inv23 = "data:image/svg+xml,%3Csvg%20xmlns=%22http://www.w3.org/2000/svg%22%20viewBox=%220%200%20320%20180%22%3E%3Crect%20width=%22320%22%20height=%22180%22%20fill=%22%23e2e8f0%22/%3E%3C/svg%3E";
const inv24 = "data:image/svg+xml,%3Csvg%20xmlns=%22http://www.w3.org/2000/svg%22%20viewBox=%220%200%20320%20180%22%3E%3Crect%20width=%22320%22%20height=%22180%22%20fill=%22%23e2e8f0%22/%3E%3C/svg%3E";
const inv25 = "data:image/svg+xml,%3Csvg%20xmlns=%22http://www.w3.org/2000/svg%22%20viewBox=%220%200%20320%20180%22%3E%3Crect%20width=%22320%22%20height=%22180%22%20fill=%22%23e2e8f0%22/%3E%3C/svg%3E";
const inv26 = "data:image/svg+xml,%3Csvg%20xmlns=%22http://www.w3.org/2000/svg%22%20viewBox=%220%200%20320%20180%22%3E%3Crect%20width=%22320%22%20height=%22180%22%20fill=%22%23e2e8f0%22/%3E%3C/svg%3E";
const inv27 = "data:image/svg+xml,%3Csvg%20xmlns=%22http://www.w3.org/2000/svg%22%20viewBox=%220%200%20320%20180%22%3E%3Crect%20width=%22320%22%20height=%22180%22%20fill=%22%23e2e8f0%22/%3E%3C/svg%3E";
const inv28 = "data:image/svg+xml,%3Csvg%20xmlns=%22http://www.w3.org/2000/svg%22%20viewBox=%220%200%20320%20180%22%3E%3Crect%20width=%22320%22%20height=%22180%22%20fill=%22%23e2e8f0%22/%3E%3C/svg%3E";
const inv29 = "data:image/svg+xml,%3Csvg%20xmlns=%22http://www.w3.org/2000/svg%22%20viewBox=%220%200%20320%20180%22%3E%3Crect%20width=%22320%22%20height=%22180%22%20fill=%22%23e2e8f0%22/%3E%3C/svg%3E";
const inv30 = "data:image/svg+xml,%3Csvg%20xmlns=%22http://www.w3.org/2000/svg%22%20viewBox=%220%200%20320%20180%22%3E%3Crect%20width=%22320%22%20height=%22180%22%20fill=%22%23e2e8f0%22/%3E%3C/svg%3E";
const inv31 = "data:image/svg+xml,%3Csvg%20xmlns=%22http://www.w3.org/2000/svg%22%20viewBox=%220%200%20320%20180%22%3E%3Crect%20width=%22320%22%20height=%22180%22%20fill=%22%23e2e8f0%22/%3E%3C/svg%3E";
const inv32 = "data:image/svg+xml,%3Csvg%20xmlns=%22http://www.w3.org/2000/svg%22%20viewBox=%220%200%20320%20180%22%3E%3Crect%20width=%22320%22%20height=%22180%22%20fill=%22%23e2e8f0%22/%3E%3C/svg%3E";
const inv33 = "data:image/svg+xml,%3Csvg%20xmlns=%22http://www.w3.org/2000/svg%22%20viewBox=%220%200%20320%20180%22%3E%3Crect%20width=%22320%22%20height=%22180%22%20fill=%22%23e2e8f0%22/%3E%3C/svg%3E";

const other1 = "data:image/svg+xml,%3Csvg%20xmlns=%22http://www.w3.org/2000/svg%22%20viewBox=%220%200%20320%20180%22%3E%3Crect%20width=%22320%22%20height=%22180%22%20fill=%22%23e2e8f0%22/%3E%3C/svg%3E";
const other2 = "data:image/svg+xml,%3Csvg%20xmlns=%22http://www.w3.org/2000/svg%22%20viewBox=%220%200%20320%20180%22%3E%3Crect%20width=%22320%22%20height=%22180%22%20fill=%22%23e2e8f0%22/%3E%3C/svg%3E";
const other3 = "data:image/svg+xml,%3Csvg%20xmlns=%22http://www.w3.org/2000/svg%22%20viewBox=%220%200%20320%20180%22%3E%3Crect%20width=%22320%22%20height=%22180%22%20fill=%22%23e2e8f0%22/%3E%3C/svg%3E";
const other4 = "data:image/svg+xml,%3Csvg%20xmlns=%22http://www.w3.org/2000/svg%22%20viewBox=%220%200%20320%20180%22%3E%3Crect%20width=%22320%22%20height=%22180%22%20fill=%22%23e2e8f0%22/%3E%3C/svg%3E";
const other5 = "data:image/svg+xml,%3Csvg%20xmlns=%22http://www.w3.org/2000/svg%22%20viewBox=%220%200%20320%20180%22%3E%3Crect%20width=%22320%22%20height=%22180%22%20fill=%22%23e2e8f0%22/%3E%3C/svg%3E";
const other6 = "data:image/svg+xml,%3Csvg%20xmlns=%22http://www.w3.org/2000/svg%22%20viewBox=%220%200%20320%20180%22%3E%3Crect%20width=%22320%22%20height=%22180%22%20fill=%22%23e2e8f0%22/%3E%3C/svg%3E";
const other7 = "data:image/svg+xml,%3Csvg%20xmlns=%22http://www.w3.org/2000/svg%22%20viewBox=%220%200%20320%20180%22%3E%3Crect%20width=%22320%22%20height=%22180%22%20fill=%22%23e2e8f0%22/%3E%3C/svg%3E";
const other8 = "data:image/svg+xml,%3Csvg%20xmlns=%22http://www.w3.org/2000/svg%22%20viewBox=%220%200%20320%20180%22%3E%3Crect%20width=%22320%22%20height=%22180%22%20fill=%22%23e2e8f0%22/%3E%3C/svg%3E";
const other9 = "data:image/svg+xml,%3Csvg%20xmlns=%22http://www.w3.org/2000/svg%22%20viewBox=%220%200%20320%20180%22%3E%3Crect%20width=%22320%22%20height=%22180%22%20fill=%22%23e2e8f0%22/%3E%3C/svg%3E";
const other10 = "data:image/svg+xml,%3Csvg%20xmlns=%22http://www.w3.org/2000/svg%22%20viewBox=%220%200%20320%20180%22%3E%3Crect%20width=%22320%22%20height=%22180%22%20fill=%22%23e2e8f0%22/%3E%3C/svg%3E";
const other11 = "data:image/svg+xml,%3Csvg%20xmlns=%22http://www.w3.org/2000/svg%22%20viewBox=%220%200%20320%20180%22%3E%3Crect%20width=%22320%22%20height=%22180%22%20fill=%22%23e2e8f0%22/%3E%3C/svg%3E";

const bat1 = "data:image/svg+xml,%3Csvg%20xmlns=%22http://www.w3.org/2000/svg%22%20viewBox=%220%200%20320%20180%22%3E%3Crect%20width=%22320%22%20height=%22180%22%20fill=%22%23e2e8f0%22/%3E%3C/svg%3E";
const bat2 = "data:image/svg+xml,%3Csvg%20xmlns=%22http://www.w3.org/2000/svg%22%20viewBox=%220%200%20320%20180%22%3E%3Crect%20width=%22320%22%20height=%22180%22%20fill=%22%23e2e8f0%22/%3E%3C/svg%3E";
const bat3 = "data:image/svg+xml,%3Csvg%20xmlns=%22http://www.w3.org/2000/svg%22%20viewBox=%220%200%20320%20180%22%3E%3Crect%20width=%22320%22%20height=%22180%22%20fill=%22%23e2e8f0%22/%3E%3C/svg%3E";
const bat4 = "data:image/svg+xml,%3Csvg%20xmlns=%22http://www.w3.org/2000/svg%22%20viewBox=%220%200%20320%20180%22%3E%3Crect%20width=%22320%22%20height=%22180%22%20fill=%22%23e2e8f0%22/%3E%3C/svg%3E";
const bat5 = "data:image/svg+xml,%3Csvg%20xmlns=%22http://www.w3.org/2000/svg%22%20viewBox=%220%200%20320%20180%22%3E%3Crect%20width=%22320%22%20height=%22180%22%20fill=%22%23e2e8f0%22/%3E%3C/svg%3E";
const bat6 = "data:image/svg+xml,%3Csvg%20xmlns=%22http://www.w3.org/2000/svg%22%20viewBox=%220%200%20320%20180%22%3E%3Crect%20width=%22320%22%20height=%22180%22%20fill=%22%23e2e8f0%22/%3E%3C/svg%3E";
const bat7 = "data:image/svg+xml,%3Csvg%20xmlns=%22http://www.w3.org/2000/svg%22%20viewBox=%220%200%20320%20180%22%3E%3Crect%20width=%22320%22%20height=%22180%22%20fill=%22%23e2e8f0%22/%3E%3C/svg%3E";

const charger1 = "data:image/svg+xml,%3Csvg%20xmlns=%22http://www.w3.org/2000/svg%22%20viewBox=%220%200%20320%20180%22%3E%3Crect%20width=%22320%22%20height=%22180%22%20fill=%22%23e2e8f0%22/%3E%3C/svg%3E";
const charger2 = "data:image/svg+xml,%3Csvg%20xmlns=%22http://www.w3.org/2000/svg%22%20viewBox=%220%200%20320%20180%22%3E%3Crect%20width=%22320%22%20height=%22180%22%20fill=%22%23e2e8f0%22/%3E%3C/svg%3E";

const dahLogo = "data:image/svg+xml,%3Csvg%20xmlns=%22http://www.w3.org/2000/svg%22%20viewBox=%220%200%20320%20180%22%3E%3Crect%20width=%22320%22%20height=%22180%22%20fill=%22%23e2e8f0%22/%3E%3C/svg%3E";
const growattLogo = "data:image/svg+xml,%3Csvg%20xmlns=%22http://www.w3.org/2000/svg%22%20viewBox=%220%200%20320%20180%22%3E%3Crect%20width=%22320%22%20height=%22180%22%20fill=%22%23e2e8f0%22/%3E%3C/svg%3E";
const solisLogo = "data:image/svg+xml,%3Csvg%20xmlns=%22http://www.w3.org/2000/svg%22%20viewBox=%220%200%20320%20180%22%3E%3Crect%20width=%22320%22%20height=%22180%22%20fill=%22%23e2e8f0%22/%3E%3C/svg%3E";
const acrelLogo = "data:image/svg+xml,%3Csvg%20xmlns=%22http://www.w3.org/2000/svg%22%20viewBox=%220%200%20320%20180%22%3E%3Crect%20width=%22320%22%20height=%22180%22%20fill=%22%23e2e8f0%22/%3E%3C/svg%3E";

import { RxHamburgerMenu } from "react-icons/rx";
import {
  FaFacebook,
  FaInstagram,
  FaLinkedin,
  FaMapMarkerAlt,
  FaPhoneAlt,
  FaEnvelope,
  FaWhatsapp,
  FaComments,
  FaViber,
  FaSun,
  FaMoon,
  FaTimes,
  FaTiktok,
  FaSolarPanel,
  FaCarBattery,
  FaChargingStation,
  FaBolt,
  FaCheck,
  FaArrowRight,
} from "react-icons/fa";
import SelectLanguage from "./SelectLanguage/SelectLanguage";
import { RiTwitterXLine } from "react-icons/ri";

const SmartImage = ({
  src,
  alt,
  className = "",
  imgClassName = "",
  loading = "lazy",
  decoding = "async",
  object = "contain",
}) => {
  const [loaded, setLoaded] = useState(false);

  return (
    <div className={`relative overflow-hidden ${className}`}>
      <div
        className={`absolute inset-0 transition-opacity duration-700 ${
          loaded ? "opacity-0" : "opacity-100"
        }`}
      >
        <div className="absolute inset-0 bg-gradient-to-br from-white/35 via-white/10 to-transparent" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_25%_30%,rgba(255,255,255,0.42),transparent_55%)] animate-pulse" />
        <div className="absolute inset-0 bg-[linear-gradient(90deg,transparent,rgba(255,255,255,0.22),transparent)] animate-[shimmer_1.1s_infinite]" />
        <div className="absolute -left-10 -top-10 h-44 w-44 rounded-full bg-white/14 blur-2xl animate-[float_3.2s_ease-in-out_infinite]" />
        <div className="absolute -right-12 -bottom-12 h-56 w-56 rounded-full bg-white/12 blur-3xl animate-[float2_4.1s_ease-in-out_infinite]" />
      </div>

      <img
        src={src}
        alt={alt}
        loading={loading}
        decoding={decoding}
        onLoad={() => setLoaded(true)}
        onError={() => setLoaded(true)}
        className={`h-full w-full object-${object} transition-all duration-700 ${
          loaded
            ? "opacity-100 scale-60 blur-0"
            : "opacity-0 scale-[1.08] blur-[6px]"
        } ${imgClassName}`}
      />

      <style>{`
        @keyframes shimmer { 0% { transform: translateX(-100%);} 100% { transform: translateX(100%);} }
        @keyframes float { 0%,100% { transform: translate(0,0);} 50% { transform: translate(16px,10px);} }
        @keyframes float2 { 0%,100% { transform: translate(0,0);} 50% { transform: translate(-18px,-12px);} }
      `}</style>
    </div>
  );
};

const TABS = [
  { key: "all", labelId: "tab-all" },
  { key: "solar", labelId: "tab-solar" },
  { key: "pv-inverter", labelId: "tab-inverter" },
  { key: "battery", labelId: "tab-battery" },
  { key: "ev", labelId: "tab-ev" },
  { key: "others", labelId: "tab-others" },
];

const brandLogos = {
  dah: dahLogo,
  growatt: growattLogo,
  solis: solisLogo,
  acrel: acrelLogo,
};

const brandNames = {
  dah: "DAH Solar",
  growatt: "Growatt",
  solis: "Solis",
  acrel: "Acrel",
};

const PRODUCTS = [
  {
    id: "sol-1",
    category: "solar",
    brand: "dah",
    name: "DHN-66Z20-DG-FS-620-650W",
    desc: "Garancia e daljes së fuqisë lineare: 30 vjet, Garancia e materialit dhe teknologjisë: 15 vjet",
    shortId: "product-sol-1-short",
    image: panel1,
  },
  {
    id: "sol-2",
    category: "solar",
    brand: "dah",
    name: "DHN-66Z16-DG-FS-600~635W",
    desc: "Garancia e daljes së fuqisë lineare: 30 vjet, Garancia e materialit dhe teknologjisë: 15 vjet",
    shortId: "product-sol-1-short",
    image: panel2,
  },
  {
    id: "sol-3",
    category: "solar",
    brand: "dah",
    name: "DHN-72X16-DG-FS-575~595W",
    desc: "Garancia e daljes së fuqisë lineare: 30 vjet, Garancia e materialit dhe teknologjisë: 15 vjet",
    shortId: "product-sol-2-short",
    image: panel3,
  },
  {
    id: "sol-4",
    category: "solar",
    brand: "dah",
    name: "DHN-54X16-DG-FS-430~440W",
    desc: "Garancia e daljes së fuqisë lineare: 30 vjet, Garancia e materialit dhe teknologjisë: 15 vjet",
    image: panel4,
  },

  {
    id: "sol-5",
    category: "solar",
    brand: "dah",
    name: "DHN-48Z16-DG-FS(BW)-435~465W",
    desc: "Garancia e daljes së fuqisë lineare: 30 vjet, Garancia e materialit dhe teknologjisë: 15 vjet",
    shortId: "product-sol-2-short",
    image: panel5,
  },
  {
    id: "sol-6",
    category: "solar",
    brand: "dah",
    name: "DHN-54Z16-DG-FS(BW)-490~520W",
    desc: "Garancia e daljes së fuqisë lineare: 30 vjet, Garancia e materialit dhe teknologjisë: 15 vjet",
    shortId: "product-sol-2-short",
    image: panel6,
  },
  {
    id: "sol-7",
    category: "solar",
    brand: "dah",
    name: "DHN-54Z16-DG-FS-490~520W",
    desc: "Garancia e daljes së fuqisë lineare: 30 vjet, Garancia e materialit dhe teknologjisë: 15 vjet",
    shortId: "product-sol-2-short",
    image: panel7,
  },
  {
    id: "sol-8",
    category: "solar",
    brand: "dah",
    name: "DHN-54X16-DG-FS-430~445W",
    desc: "Garancia e daljes së fuqisë lineare: 30 vjet, Garancia e materialit dhe teknologjisë: 15 vjet",
    shortId: "product-sol-2-short",
    image: panel8,
  },
  {
    id: "sol-9",
    category: "solar",
    brand: "dah",
    name: "DHN-60X16-DG-FS-475~495W",
    desc: "Garancia e daljes së fuqisë lineare: 30 vjet, Garancia e materialit dhe teknologjisë: 15 vjet",
    shortId: "product-sol-2-short",
    image: panel9,
  },
  {
    id: "sol-10",
    category: "solar",
    brand: "dah",
    name: "DHN-48Z16-DG-FS-435~465W",
    desc: "Garancia e daljes së fuqisë lineare: 30 vjet, Garancia e materialit dhe teknologjisë: 15 vjet",
    shortId: "product-sol-2-short",
    image: panel10,
  },
  {
    id: "sol-11",
    category: "solar",
    brand: "dah",
    name: "DHN-60X16-DG-FS(BW) 475~495W",
    desc: "Garancia e daljes së fuqisë lineare: 30 vjet, Garancia e materialit dhe teknologjisë: 15 vjet",
    shortId: "product-sol-2-short",
    image: panel11,
  },
  {
    id: "sol-12",
    category: "solar",
    brand: "dah",
    name: "DHN-72X16-DG-FS(BW) 575~595W",
    desc: "Garancia e daljes së fuqisë lineare: 30 vjet, Garancia e materialit dhe teknologjisë: 15 vjet",
    shortId: "product-sol-2-short",
    image: panel12,
  },
  {
    id: "sol-13",
    category: "solar",
    brand: "dah",
    name: "DHN-66Z16-DG-FS(BB)-600~635W",
    desc: "Garancia e daljes së fuqisë lineare: 30 vjet, Garancia e materialit dhe teknologjisë: 15 vjet",
    shortId: "product-sol-2-short",
    image: panel13,
  },
  {
    id: "sol-14",
    category: "solar",
    brand: "dah",
    name: "DHN-54X16-DG-FS(BB)-430~440W",
    desc: "Garancia e daljes së fuqisë lineare: 30 vjet, Garancia e materialit dhe teknologjisë: 15 vjet",
    shortId: "product-sol-2-short",
    image: panel14,
  },
  {
    id: "sol-15",
    category: "solar",
    brand: "dah",
    name: "DHN-48Z20-DG-FS(BB)-435~465W",
    desc: "Garancia e daljes së fuqisë lineare: 30 vjet, Garancia e materialit dhe teknologjisë: 15 vjet",
    shortId: "product-sol-2-short",
    image: panel15,
  },
  {
    id: "sol-16",
    category: "solar",
    brand: "dah",
    name: "DHN-54Z20-DG-FS(BB)-490~520W",
    desc: "Garancia e daljes së fuqisë lineare: 30 vjet, Garancia e materialit dhe teknologjisë: 15 vjet",
    shortId: "product-sol-2-short",
    image: panel16,
  },
  {
    id: "sol-17",
    category: "solar",
    brand: "dah",
    name: "DHN-66Z20-DG-FS(BB)-585~625W",
    desc: "Garancia e daljes së fuqisë lineare: 30 vjet, Garancia e materialit dhe teknologjisë: 15 vjet",
    shortId: "product-sol-2-short",
    image: panel17,
  },
  {
    id: "sol-18",
    category: "solar",
    brand: "dah",
    name: "DHN-54Z16-DG-FS(BB)-490~520W",
    desc: "Garancia e daljes së fuqisë lineare: 30 vjet, Garancia e materialit dhe teknologjisë: 15 vjet",
    shortId: "product-sol-2-short",
    image: panel18,
  },
  {
    id: "sol-19",
    category: "solar",
    brand: "dah",
    name: "DHN-48Z16-DG-FS(BB)-435~465W",
    desc: "Garancia e daljes së fuqisë lineare: 30 vjet, Garancia e materialit dhe teknologjisë: 15 vjet",
    shortId: "product-sol-2-short",
    image: panel19,
  },
  {
    id: "sol-20",
    category: "solar",
    brand: "dah",
    name: "DHN-54X16-DG-FS(BB)-430~445W",
    desc: "Garancia e daljes së fuqisë lineare: 30 vjet, Garancia e materialit dhe teknologjisë: 15 vjet",
    shortId: "product-sol-2-short",
    image: panel20,
  },
  {
    id: "sol-21",
    category: "solar",
    brand: "dah",
    name: "DHN-60X16-DG-FS(BB) 475~495W",
    desc: "Garancia e daljes së fuqisë lineare: 30 vjet, Garancia e materialit dhe teknologjisë: 15 vjet",
    shortId: "product-sol-2-short",
    image: panel21,
  },
  {
    id: "sol-22",
    category: "solar",
    brand: "dah",
    name: "DHN-72X16-DG-FS(BB) 575~595W",
    desc: "Garancia e daljes së fuqisë lineare: 30 vjet, Garancia e materialit dhe teknologjisë: 15 vjet",
    shortId: "product-sol-2-short",
    image: panel22,
  },

  {
    id: "inv-1",
    category: "pv-inverter",
    brand: "growatt",
    name: "MIC 750-3300TL-X-X2(Pro)",
    image: inv7,
  },

  {
    id: "inv-2",
    category: "pv-inverter",
    brand: "growatt",
    name: "MIN 2500-5000TL-XA",
    image: inv13,
  },
  {
    id: "inv-3",
    category: "pv-inverter",
    brand: "growatt",
    name: "MIN 2500-6000TL-XH",
    image: inv14,
  },
  {
    id: "inv-4",
    category: "pv-inverter",
    brand: "growatt",
    name: "MIN 2500-6000TL-XH2",
    image: inv15,
  },
  {
    id: "inv-5",
    category: "pv-inverter",
    brand: "growatt",
    name: "MIN 3000-11400TL-XH-US",
    image: inv16,
  },
  {
    id: "inv-6",
    category: "pv-inverter",
    brand: "growatt",
    name: "MIN 7000-10000TL-X-X2",
    image: inv17,
  },
  {
    id: "inv-7",
    category: "pv-inverter",
    brand: "growatt",
    name: "MIN 2500-6000TL-X-X2(Pro)",
    image: inv18,
  },

  {
    id: "inv-8",
    category: "pv-inverter",
    brand: "growatt",
    name: "MOD 3-15KTL3-HU",
    image: inv19,
  },
  {
    id: "inv-9",
    category: "pv-inverter",
    brand: "growatt",
    name: "MOD 3-15KTL3-X-X2(Pro)",
    image: inv20,
  },
  {
    id: "inv-10",
    category: "pv-inverter",
    brand: "growatt",
    name: "MOD 3-33KTL3-X3",
    image: inv21,
  },
  {
    id: "inv-11",
    category: "pv-inverter",
    brand: "growatt",
    name: "MOD 3000-10000TL3-XH",
    image: inv22,
  },

  {
    id: "inv-12",
    category: "pv-inverter",
    brand: "growatt",
    name: "MID 11-30KTL3-XH",
    image: inv8,
  },
  {
    id: "inv-13",
    category: "pv-inverter",
    brand: "growatt",
    name: "MID 15-30KTL3-X-X2",
    image: inv9,
  },
  {
    id: "inv-14",
    category: "pv-inverter",
    brand: "growatt",
    name: "MID 25-40KTL3-X",
    image: inv10,
  },
  {
    id: "inv-15",
    category: "pv-inverter",
    brand: "growatt",
    name: "MID 29.9-50K-HU",
    image: inv11,
  },
  {
    id: "inv-16",
    category: "pv-inverter",
    brand: "growatt",
    name: "MID 30-50KTL3-X2",
    image: inv12,
  },

  {
    id: "inv-17",
    category: "pv-inverter",
    brand: "growatt",
    name: "MAC 50-70KTL3-X LV-MV",
    image: inv1,
  },
  {
    id: "inv-18",
    category: "pv-inverter",
    brand: "growatt",
    name: "MAX 50-80KTL3 LV",
    image: inv2,
  },
  {
    id: "inv-19",
    category: "pv-inverter",
    brand: "growatt",
    name: "MAX 100-150KTL3-X LV",
    image: inv3,
  },
  {
    id: "inv-20",
    category: "pv-inverter",
    brand: "growatt",
    name: "MAX 100-150KTL3-X2 LV-MV",
    image: inv4,
  },
  {
    id: "inv-21",
    category: "pv-inverter",
    brand: "growatt",
    name: "MAX 185-253KTL3-X HV",
    image: inv5,
  },
  {
    id: "inv-22",
    category: "pv-inverter",
    brand: "growatt",
    name: "MAX 320-350K-X",
    image: inv6,
  },
  {
    id: "bat-1",
    category: "battery",
    brand: "growatt",
    name: "ALP LV Battery",
    image: bat1,
  },
  {
    id: "bat-2",
    category: "battery",
    brand: "growatt",
    name: "APX HV Battery 2.0",
    image: bat2,
  },
  {
    id: "bat-3",
    category: "battery",
    brand: "growatt",
    name: "APX HV Battery",
    image: bat3,
  },
  {
    id: "bat-4",
    category: "battery",
    brand: "growatt",
    name: "ARK HV Battery",
    image: bat4,
  },
  {
    id: "bat-5",
    category: "battery",
    brand: "growatt",
    name: "ARK LV Battery",
    image: bat5,
  },
  {
    id: "bat-6",
    category: "battery",
    brand: "growatt",
    name: "ARK XH Battery",
    image: bat6,
  },
  {
    id: "bat-7",
    category: "battery",
    brand: "growatt",
    name: "AXE LV Battery",
    image: bat7,
  },
  {
    id: "inv-25",
    category: "pv-inverter",
    brand: "solis",
    name: "Solis-1P(3.6-5)K-4G-US (PLUS)",
    image: inv23,
  },
  {
    id: "inv-26",
    category: "pv-inverter",
    brand: "solis",
    name: "Solis-1P(6-10)K-4G-US (PLUS)",
    image: inv24,
  },
  {
    id: "inv-27",
    category: "pv-inverter",
    brand: "solis",
    name: "S6-GC30K-LV-US/S5-GC60K-LV-US",
    image: inv25,
  },
  {
    id: "inv-28",
    category: "pv-inverter",
    brand: "solis",
    name: "S6-GC(25-60)K-US",
    image: inv26,
  },
  {
    id: "inv-29",
    category: "pv-inverter",
    brand: "solis",
    name: "S5-GC(75-125)K-US",
    image: inv27,
  },
  {
    id: "inv-30",
    category: "pv-inverter",
    brand: "solis",
    name: "Solis-(125-255)K-EHV-5G-US-PLUS",
    image: inv28,
  },
  {
    id: "inv-31",
    category: "pv-inverter",
    brand: "solis",
    name: "S6-GU(250-350)K-EHV-US",
    image: inv29,
  },
  {
    id: "inv-32",
    category: "pv-inverter",
    brand: "solis",
    name: "Solis-4200-MV Skid Solution",
    image: inv30,
  },
  {
    id: "inv-33",
    category: "pv-inverter",
    brand: "solis",
    name: "S6-EH1P(3.8-11.4)K-H-US",
    image: inv31,
  },
  {
    id: "inv-34",
    category: "pv-inverter",
    brand: "solis",
    name: "S6-EH2P(9.6-16)K03-SV-YD-L-US",
    image: inv32,
  },
  {
    id: "inv-35",
    category: "pv-inverter",
    brand: "solis",
    name: "S6-EH3P(30-60)K-NV-YD-H-US  ",
    image: inv33,
  },

  {
    id: "oth-1",
    category: "others",
    name: "TPM-CT-E-EU",
    brand: "growatt",
    desc: "Smart Meter",
    detailsBullets: ["Smart Meter"],
    specsIds: [],
    image: other1,
  },
  {
    id: "oth-2",
    category: "others",
    brand: "growatt",
    name: "TPM-CT-E-US",
    desc: "Smart Meter",
    detailsBullets: ["Smart Meter"],
    specsIds: [],
    image: other2,
  },
  {
    id: "oth-3",
    category: "others",
    brand: "growatt",
    name: "Smart Meter",
    desc: "Smart Meter",
    detailsBullets: ["Smart Meter"],
    specsIds: [],
    image: other3,
  },
  {
    id: "oth-4",
    category: "others",
    brand: "solis",
    brand: "solis",
    name: "S1-W4G-ST",
    desc: "Wi-Fi & Cellular Data Logger / Provides detailed system information for remote troubleshooting / Comes with both Wi-Fi and 4G cellular communication options",
    detailsBullets: [
      "Wi-Fi & Cellular Data Logger",
      "Provides detailed system information for remote troubleshooting",
      "Comes with both Wi-Fi and 4G cellular communication options",
    ],
    specsIds: [],
    image: other4,
  },
  {
    id: "oth-5",
    category: "others",
    brand: "solis",
    brand: "solis",
    name: "S2-WL-ST",
    desc: "Wi-Fi & LAN Data Logger / Support WiFi and LAN communication / Sends alarm notifications through text and email",
    detailsBullets: [
      "Wi-Fi & LAN Data Logger",
      "Support WiFi and LAN communication",
      "Sends alarm notifications through text and email",
    ],
    specsIds: [],
    image: other5,
  },
  {
    id: "oth-6",
    category: "others",
    brand: "solis",
    brand: "solis",
    name: "S5-WiFi-ST",
    desc: "Solis Wi-Fi Data Logger / Send alarm notifications through text and email / Support dual-band router with 5GHz and 2.4GHz",
    detailsBullets: [
      "Solis Wi-Fi Data Logger",
      "Send alarm notifications through text and email",
      "Support dual-band router with 5GHz and 2.4GHz",
    ],
    specsIds: [],
    image: other6,
  },
  {
    id: "oth-7",
    category: "others",
    brand: "solis",
    brand: "solis",
    name: "Solis-EPM3-5G-PRO",
    desc: "Export Power Manager / Simultaneous control of 20 X Solis inverters / Monitor power generation and load consumption at all times",
    detailsBullets: [
      "Export Power Manager",
      "Simultaneous control of 20 X Solis inverters",
      "Monitor power generation and load consumption at all times",
    ],
    specsIds: [],
    image: other7,
  },
  {
    id: "oth-8",
    category: "others",
    brand: "solis",
    brand: "solis",
    name: "S2-PLC-CCO",
    desc: "S2-PLC-CCO (CCO: Central Controller) is applied in PV systems to achieve power line communication. Power Line Communication is transmission of data over the AC Wires of the system.",
    detailsBullets: [
      "S2-PLC-CCO (CCO: Central Controller) for PV systems",
      "Achieves power line communication over AC wires",
    ],
    specsIds: [],
    image: other8,
  },
  {
    id: "oth-9",
    category: "others",
    brand: "solis",
    brand: "solis",
    name: "Solis-RSD(1-2)L-1G",
    desc: "Solis Rapid Shutdown Device Certified to UL1741 standard and compliant with 2014 NEC 690.12 rapid shutdown",
    detailsBullets: [
      "Solis Rapid Shutdown Device",
      "Certified to UL1741 standard",
      "Compliant with 2014 NEC 690.12 rapid shutdown",
    ],
    specsIds: [],
    image: other9,
  },
  {
    id: "oth-10",
    category: "others",
    brand: "solis",
    brand: "solis",
    name: "Solis-AC Combiner",
    desc: "Solis AC Combiner Box / Strong safety, high economy, standard overcurrent protection / Easy connection, simple operation",
    detailsBullets: [
      "Solis AC Combiner Box",
      "Strong safety, high economy, standard overcurrent protection",
      "Easy connection, simple operation",
    ],
    specsIds: [],
    image: other10,
  },
  {
    id: "oth-11",
    category: "others",
    brand: "solis",
    brand: "acrel",
    name: "Acrel ADL3000-E Three Phase Multifunction Energy Meter",
    desc: "New generation Solis PV monitoring platform",
    detailsBullets: ["New generation Solis PV monitoring platform"],
    specsIds: [],
    image: other11,
  },
  {
    id: "ev-1",
    category: "ev",
    nameId: "product-ev-1-name",

    shortId: "product-ev-1-short",
    specsIds: ["spec-ac", "spec-7-22kw", "spec-rfid", "spec-smart-app"],
    image: charger1,
  },
  {
    id: "ev-2",
    category: "ev",
    nameId: "product-ev-2-name",
    shortId: "product-ev-2-short",
    specsIds: ["spec-ac", "spec-7-22kw", "spec-rfid", "spec-smart-app"],
    image: charger2,
  },
];

const CategoryIcon = ({ cat }) => {
  if (cat === "solar") return <FaSolarPanel />;
  if (cat === "pv-inverter") return <FaBolt />;
  if (cat === "battery") return <FaCarBattery />;
  if (cat === "ev") return <FaChargingStation />;
  return <FaCheck />;
};

const categoryLabelId = (cat) => {
  if (cat === "solar") return "tab-solar";
  if (cat === "inverter") return "tab-inverter";
  if (cat === "battery") return "tab-battery";
  if (cat === "ev") return "tab-ev";
  if (cat === "others") return "tab-others";
  return "tab-all";
};

export default function ProductPage() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [showContacts, setShowContacts] = useState(false);
  const [isDarkMode, setIsDarkMode] = useState(false);
  const [isMobile, setIsMobile] = useState(false);

  const [tab, setTab] = useState("all");
  const [active, setActive] = useState(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const inject = (src) =>
      new Promise((resolve, reject) => {
        if (document.querySelector(`script[src="${src}"]`)) return resolve();
        const s = document.createElement("script");
        s.src = src;
        s.defer = true;
        s.onload = resolve;
        s.onerror = reject;
        document.body.appendChild(s);
      });

    inject("https://example.invalid")
      .then(() =>
        inject("https://example.invalid"),
      )
      .catch(() => {});
  }, []);

  useEffect(() => {
    const mq = window.matchMedia("(max-width: 1024px)");
    const onChange = () => setIsMobile(mq.matches);
    onChange();
    mq.addEventListener?.("change", onChange);
    return () => mq.removeEventListener?.("change", onChange);
  }, []);

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === "Escape") setActive(null);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const menuItems = [
    { labelId: "nav-home", to: "/" },
    { labelId: "nav-about", href: "/aboutus" },
    { labelId: "nav-products", href: "/products" },
    { labelId: "nav-projects", href: "/projects" },
    { labelId: "nav-latest-news", to: "/blog" },
  ];

  const filtered = useMemo(() => {
    if (tab === "all") return PRODUCTS;
    return PRODUCTS.filter(
      (p) =>
        p.category === tab ||
        (tab === "pv-inverter" && p.category === "pv-inverter"),
    );
  }, [tab]);

  return (
    <div
      className={`min-h-screen overflow-hidden transition-colors duration-300 flex flex-col ${
        isDarkMode ? "bg-[#050505] text-white" : "bg-[#f1f1ee] text-black"
      }`}
    >
      <header
        className={`fixed inset-x-0 top-0 z-40 transition-all duration-500 ${
          scrolled
            ? isDarkMode
              ? "backdrop-blur-sm bg-black/30 border-b border-white/10 shadow-lg text-white"
              : "backdrop-blur-sm bg-white/20 border-b border-white/30 shadow-lg text-black"
            : isDarkMode
              ? "text-white"
              : "text-black"
        }`}
      >
        <div className="mx-auto w-full px-4 sm:px-6 lg:px-8">
          <div className="flex h-16 items-center justify-between">
            <Link to="/" className="flex items-center gap-3">
              <img
                src={scrolled ? logoRed : logoWhite}
                alt="JV Group"
                className="h-72 w-auto lg:h-80 pt-8 pb-6 xl:h-h-80 transition-all duration-500"
              />
            </Link>

            <div className="flex items-center gap-3">
              <SelectLanguage variant="navbar" />

              <button
                onClick={() => setIsDarkMode((prev) => !prev)}
                className="inline-flex bg-red-600 text-white items-center gap-2 rounded-full border border-2 border-red-600 w-10 h-10 flex items-center justify-center text-xs uppercase tracking-wide"
              >
                {isDarkMode ? (
                  <FaSun className="text-xl" style={{ color: "white" }} />
                ) : (
                  <FaMoon className="text-sm" style={{ color: "white" }} />
                )}
              </button>

              <div
                className="relative flex items-center gap-4"
                onMouseEnter={() => !isMobile && setOpen(true)}
                onMouseLeave={() => !isMobile && setOpen(false)}
              >
                <button
                  type="button"
                  onClick={() => isMobile && setOpen((v) => !v)}
                  className="inline-flex h-10 w-10 items-center justify-center rounded-md bg-red-600 text-black transition"
                  aria-label="Menu"
                  aria-expanded={open}
                >
                  <RxHamburgerMenu size={28} className="text-[#f1f1ee]" />
                </button>

                <div
                  className={`absolute right-0 top-[40px] origin-top-right rounded-xl
                  ${
                    isDarkMode
                      ? "bg-[#0f0f10] text-white border-white/10"
                      : "bg-[#f1f1ee] text-black border-white/40"
                  }
                  backdrop-blur-md border shadow-lg transition-all duration-200 ease-out
                  ${
                    open
                      ? "opacity-100 translate-y-0 scale-100 pointer-events-auto"
                      : "opacity-0 -translate-y-2 scale-95 pointer-events-none"
                  }`}
                  onMouseEnter={() => !isMobile && setOpen(true)}
                  onMouseLeave={() => !isMobile && setOpen(false)}
                >
                  <div
                    className={`w-[260px] px-4 py-3 space-y-2 ${isDarkMode ? "text-white" : "text-black"}`}
                  >
                    {menuItems.map((item) =>
                      item.to ? (
                        <Link
                          key={item.labelId}
                          to={item.to}
                          onClick={() => isMobile && setOpen(false)}
                          className={`block rounded-md px-3 py-2 text-sm font-medium ${
                            isDarkMode
                              ? "hover:bg-white/10"
                              : "hover:bg-black/10"
                          }`}
                        >
                          <FormattedMessage id={item.labelId} />
                        </Link>
                      ) : (
                        <a
                          key={item.labelId}
                          href={item.href}
                          onClick={() => isMobile && setOpen(false)}
                          className={`block rounded-md px-3 py-2 text-sm font-medium ${
                            isDarkMode
                              ? "hover:bg-white/10"
                              : "hover:bg-black/10"
                          }`}
                        >
                          <FormattedMessage id={item.labelId} />
                        </a>
                      ),
                    )}

                    <a
                      href="/contact"
                      onClick={() => isMobile && setOpen(false)}
                      className="block rounded-md px-3 py-2 text-sm font-semibold bg-[#EE3F3A] text-white hover:bg-[#d63732]"
                    >
                      <FormattedMessage id="contact-us" />
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </header>

      <main className="flex-1 pt-16">
        <section
          className="relative h-[40vh] flex items-center justify-center"
          style={{
            backgroundImage: `url(${heroImg})`,
            backgroundSize: "cover",
            backgroundPosition: "bottom",
          }}
        >
          <div className="absolute inset-0 bg-black/60" />
          <div className="relative z-10 text-center text-white px-6">
            <h1 className="text-5xl xl:text-6xl font-bold mb-6">
              <FormattedMessage id="products-title" />
            </h1>
            <p className="text-xl text-gray-200">
              <FormattedMessage id="products-hero-desc" />
            </p>
          </div>
        </section>

        <section id="katalogu" className="py-12 lg:py-16 px-4 sm:px-6 lg:px-10">
          <div className="mx-auto">
            <div className="flex flex-col lg:flex-row items-center justify-center m-auto text-center lg:items-center gap-6">
              <div>
                <div
                  className={`text-sm font-semibold uppercase ${isDarkMode ? "text-gray-300" : "text-gray-600"}`}
                >
                  <FormattedMessage id="categories" />
                </div>

                <h2 className="mt-2 text-3xl md:text-4xl font-bold leading-tight">
                  <FormattedMessage id="choose-ideal-product" />
                </h2>

                <p
                  className={`mt-3 text-sm max-w-2xl ${isDarkMode ? "text-gray-300" : "text-gray-700"}`}
                >
                  <FormattedMessage id="products-subtext" />
                </p>
              </div>
            </div>

            <div className="mt-10">
              <div className="flex flex-wrap m-auto items-center justify-center gap-2">
                {TABS.map((t) => {
                  const activeTab = tab === t.key;

                  return (
                    <button
                      key={t.key}
                      onClick={() => setTab(t.key)}
                      className={`px-5 py-2.5 rounded-full border font-semibold transition ${
                        activeTab
                          ? "bg-black text-white border-black"
                          : isDarkMode
                            ? "bg-white/5 text-white border-white/10 hover:bg-white/10"
                            : "bg-white text-black border-black/10 hover:bg-black/5"
                      }`}
                    >
                      <FormattedMessage id={t.labelId} />
                    </button>
                  );
                })}
              </div>

              <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {filtered.map((p) => (
                  <article
                    key={p.id}
                    className={`group rounded-[28px] border shadow-[0_10px_35px_rgba(0,0,0,0.08)] overflow-hidden ${
                      isDarkMode
                        ? "bg-white/5 border-white/10"
                        : "bg-white border-black/10"
                    }`}
                  >
                    <div className="relative h-[210px] bg-[#f4f7ff] overflow-hidden flex items-center justify-center">
                      <SmartImage
                        src={p.image}
                        alt={p.id}
                        className="h-full w-full"
                        imgClassName="max-h-[175px] pt-4 w-auto max-w-[85%] transition-transform duration-500 group-hover:scale-[1.04]"
                        object="contain"
                      />

                      {p.brand && brandLogos[p.brand] && (
                        <div className="absolute top-4 left-4 flex items-center gap-2 bg-white/90 rounded-full px-3 py-1 shadow-sm border border-black/5">
                          <img
                            src={brandLogos[p.brand]}
                            alt={brandNames[p.brand]}
                            className="h-4 w-auto object-contain"
                          />
                        </div>
                      )}
                    </div>

                    <div className="p-5">
                      <h3
                        className={`text-xl font-bold leading-tight mb-2 ${isDarkMode ? "text-white" : "text-gray-900"}`}
                      >
                        {p.nameId ? <FormattedMessage id={p.nameId} /> : p.name}
                      </h3>

                      <p
                        className={`mt-1 text-sm ${isDarkMode ? "text-gray-300" : "text-gray-700"}`}
                      >
                        {p.shortId && <FormattedMessage id={p.shortId} />}
                      </p>

                      {Array.isArray(p.specsIds) && p.specsIds.length > 0 && (
                        <div className="mt-4 flex flex-wrap gap-2">
                          {p.specsIds.slice(0, 4).map((s, i) => (
                            <span
                              key={i}
                              className={`text-xs font-semibold px-3 py-1 rounded-full border ${
                                isDarkMode
                                  ? "bg-white/5 border-white/10 text-gray-200"
                                  : "bg-black/5 border-black/10"
                              }`}
                            >
                              <FormattedMessage id={s} />
                            </span>
                          ))}
                        </div>
                      )}

                      <Link
                        to={`/contact?product=${encodeURIComponent(p.name)}`}
                        className="inline-flex items-center gap-2 px-5 py-2.5 mt-4 rounded-full bg-[#EE3F3A] text-white text-sm font-semibold hover:bg-[#d63732] transition-shadow duration-300 hover:shadow-md"
                      >
                        <FormattedMessage id="request-offer" />
                        <FaArrowRight className="text-xs" />
                      </Link>
                    </div>
                  </article>
                ))}
              </div>

              {filtered.length === 0 && (
                <div
                  className={`mt-10 text-center ${isDarkMode ? "text-gray-300" : "text-gray-600"}`}
                >
                  <p className="text-lg font-semibold">
                    <FormattedMessage
                      id="coming-soon"
                      defaultMessage="Duke u përgatitur..."
                    />
                  </p>
                </div>
              )}
            </div>
          </div>
        </section>
      </main>

      {active && (
        <div
          className="fixed inset-0 z-[60] bg-black/60 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setActive(null)}
        >
          <div
            className={`w-full rounded-[28px] overflow-hidden shadow-2xl border ${
              isDarkMode
                ? "bg-[#0b0b0b] border-white/10"
                : "bg-white border-white/10"
            }`}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative h-[280px] md:h-[360px] bg-[#f4f7ff]">
              <SmartImage
                src={active.image}
                alt={active.id}
                className="absolute inset-0 h-full w-full p-8"
                imgClassName="h-full w-full"
                object="contain"
                loading="eager"
              />

              <button
                onClick={() => setActive(null)}
                className="absolute top-4 right-4 h-11 w-11 rounded-full bg-white/90 hover:bg-white grid place-items-center shadow-lg"
                aria-label="Mbyll"
              >
                <FaTimes className="text-gray-900" />
              </button>

              <div className="absolute left-6 bottom-6 right-6">
                <div className="flex flex-wrap gap-2 mb-3">
                  <span className="bg-white/15 text-black text-xs px-3 py-1 rounded-full border border-white/20 inline-flex items-center gap-2">
                    <span className="text-red-300">
                      <CategoryIcon cat={active.category} />
                    </span>
                    <FormattedMessage id={categoryLabelId(active.category)} />
                  </span>
                </div>

                <h3 className="text-black text-2xl md:text-3xl font-bold">
                  <FormattedMessage id={active.nameId} />
                </h3>
                <p className="text-black/85 mt-2 max-w-3xl">
                  <FormattedMessage id={active.shortId} />
                </p>
              </div>
            </div>

            <div className="p-6 md:p-7">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div
                  className={`rounded-2xl border p-4 ${
                    isDarkMode
                      ? "border-white/10 bg-white/5"
                      : "border-black/10 bg-black/5"
                  }`}
                >
                  <div className="text-sm font-bold text-gray-900">
                    <FormattedMessage id="description-title" />
                  </div>
                  <div className="text-sm mt-1 text-gray-700">
                    <FormattedMessage id="description-text" />
                  </div>
                </div>

                <div
                  className={`rounded-2xl border p-4 ${
                    isDarkMode
                      ? "border-white/10 bg-white/5"
                      : "border-black/10 bg-black/5"
                  }`}
                >
                  <div
                    className={`text-sm font-bold ${isDarkMode ? "text-white" : "text-gray-900"}`}
                  >
                    <FormattedMessage id="specs-title" />
                  </div>
                  <ul className="mt-2 space-y-2">
                    {active.specsIds.map((s, i) => (
                      <li
                        key={i}
                        className={`text-sm flex items-start gap-2 ${
                          isDarkMode ? "text-gray-300" : "text-gray-700"
                        }`}
                      >
                        <span className="mt-1 text-red-600">
                          <FaCheck />
                        </span>
                        <FormattedMessage id={s} />
                      </li>
                    ))}
                  </ul>
                </div>

                <div
                  className={`rounded-2xl border p-4 ${
                    isDarkMode
                      ? "border-white/10 bg-white/5"
                      : "border-black/10 bg-black/5"
                  }`}
                >
                  <div
                    className={`text-sm font-extrabold ${isDarkMode ? "text-white" : "text-gray-900"}`}
                  >
                    <FormattedMessage id="recommendation-title" />
                  </div>
                  <div
                    className={`text-sm mt-1 ${isDarkMode ? "text-gray-300" : "text-gray-700"}`}
                  >
                    <FormattedMessage id="recommendation-text" />
                  </div>

                  <div className="mt-4 flex flex-wrap gap-3">
                    <Link
                      to="/contact"
                      className="rounded-full bg-[#EE3F3A] text-white px-5 py-2.5 text-sm font-semibold hover:bg-[#d63732] transition"
                    >
                      <FormattedMessage id="contact-us" />
                    </Link>
                    <a
                      href="/projects"
                      className={`rounded-full border px-5 py-2.5 text-sm font-semibold transition ${
                        isDarkMode
                          ? "border-white/15 text-white hover:bg-white/10"
                          : "border-black/15 text-black hover:bg-black/5"
                      }`}
                    >
                      <FormattedMessage id="view-projects" />
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      <footer
        className={`py-4 transition-colors duration-300 ${
          isDarkMode ? "bg-[#1E1E1E] text-white" : "bg-[#4B4B4D] text-white"
        }`}
      >
        <div className="mx-auto px-6 lg:px-8 grid gap-10 grid-cols-1 sm:grid-cols-2 lg:grid-cols-[1fr_2fr_1fr_1fr]">
          <div className="pl:0 lg:pl-14">
            <img
              src={logoWhite1}
              alt="JV Group"
              className="mb-4 pt-5 w-48 h-auto"
            />
            <p className="font-roboto text-3xl xl:text-4xl leading-tight max-w-xs">
              <FormattedMessage id="drite-dhe-diell" />
            </p>
          </div>

          <div>
            <div className="rounded-2xl overflow-hidden border border-white/10 shadow-lg">
              <iframe
                title="JV Group Location"
                src="https://example.invalid"
                width="100%"
                height="220"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="block"
              />
            </div>
          </div>

          <div className="sm:pl-0 pl-0 lg:pl-16">
            <h4 className="font-semibold text-lg mb-4">
              <FormattedMessage id="quick-links" />
            </h4>
            <ul className="space-y-2 text-gray-300 text-sm">
              <li>
                <Link to="/" className="hover:text-[#EE3F3A]">
                  <FormattedMessage id="nav-home" />
                </Link>
              </li>
              <li>
                <a href="/products" className="hover:text-[#EE3F3A]">
                  <FormattedMessage id="nav-products" />
                </a>
              </li>
              <li>
                <a href="/projects" className="hover:text-[#EE3F3A]">
                  <FormattedMessage id="nav-projects" />
                </a>
              </li>
              <li>
                <Link to="/contact" className="hover:text-[#EE3F3A]">
                  <FormattedMessage id="contacts" />
                </Link>
              </li>
            </ul>
            <div className="mt-5">
              <SelectLanguage variant="footer" />
            </div>
          </div>

          <div>
            <h4 className="font-semibold text-lg mb-4">
              <FormattedMessage id="contact-title" />
            </h4>
            <ul className="space-y-4 text-gray-300 text-sm">
              <li className="flex items-start gap-3">
                <FaMapMarkerAlt className="mt-1" />
                <a
                  href="https://example.invalid"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#EE3F3A]"
                >
                  <FormattedMessage id="address-value" />
                </a>
              </li>
              <li className="flex items-start gap-3">
                <FaPhoneAlt className="mt-1" />
                <a href="tel:+000000000 000 000" className="hover:text-[#EE3F3A]">
                  +000 000 000
                </a>
              </li>
              <li className="flex items-start gap-3">
                <FaEnvelope className="mt-1" />
                <a
                  href="mailto:portfolio@example.invalid"
                  className="hover:text-[#EE3F3A]"
                >
                  portfolio@example.invalid
                </a>
              </li>
            </ul>

            <div className="mt-6 flex gap-4 text-2xl">
              <a
                href="https://example.invalid"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-[#EE3F3A]"
              >
                <FaFacebook />
              </a>

              <a
                href="https://example.invalid"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-[#EE3F3A]"
              >
                <FaInstagram />
              </a>

              <a
                href="https://example.invalid"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-[#EE3F3A]"
              >
                <FaLinkedin />
              </a>

              <a
                href="https://example.invalid"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-[#EE3F3A]"
              >
                <FaTiktok />
              </a>
              <a
                href="https://example.invalid"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-[#EE3F3A]"
              >
                <RiTwitterXLine />
              </a>
            </div>
          </div>
        </div>

        <div className="mt-3 text-center text-xs text-gray-300/80">
          &copy; {new Date().getFullYear()} JV Group.{" "}
          <FormattedMessage id="copyright" />
        </div>
      </footer>

      <div className="fixed left-14 bottom-7 z-50 flex flex-col items-start gap-3">
        {showContacts && (
          <div className="mb-0 flex flex-col gap-2 ml-1">
            <a
              href="https://example.invalid"
              target="_blank"
              rel="noopener noreferrer"
              className="h-12 w-12 rounded-full bg-[#25D366] flex items-center justify-center shadow-lg hover:scale-105 transition-transform"
              aria-label="WhatsApp"
            >
              <FaWhatsapp className="text-white text-2xl" />
            </a>
            <a
              href="viber://chat?number=%2B38344666327"
              className="h-12 w-12 rounded-full bg-[#7360F2] flex items-center justify-center shadow-lg hover:scale-105 transition-transform"
              aria-label="Viber"
            >
              <FaViber className="text-white text-2xl" />
            </a>
          </div>
        )}

        <button
          onClick={() => setShowContacts((v) => !v)}
          className="h-14 w-14 rounded-full bg-[#DC2626] flex items-center justify-center shadow-lg hover:scale-105 transition-transform"
          aria-label="Kontaktet"
        >
          <FaComments className="text-white text-3xl" />
        </button>

        <style>{`
          .o_livechat_button, .o-im-livechat, .o_livechat_widget, .o_livechat {
            right: 18px !important;
            bottom: 96px !important;
            z-index: 60 !important;
          }
          @media (max-width: 640px) {
            .o_livechat_button, .o-im-livechat, .o_livechat_widget, .o_livechat {
              right: 14px !important;
              bottom: 92px !important;
            }
          }
        `}</style>
      </div>
    </div>
  );
}
