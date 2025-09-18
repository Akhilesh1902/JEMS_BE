import express from "express";
import db from "../services/db.js";

const scholarRouter = express.Router();

// Example route: Get all scholars
scholarRouter.get("/research_streammaster", (req, res) => {
  const sql = "SELECT * FROM research_streammaster";

  db.query(sql, (err, results) => {
    if (err) {
      console.error("Database query error:", err);
      return res.status(500).json({ error: "Database error" });
    }
    res.json(results);
  });
});

function insertStudentBasicDetails(details) {
  console.log({ details });
  return new Promise((resolve, reject) => {
    const sql = `
      INSERT INTO student_basic_master (
        studentregid, studentbasicfirstname, studentbasiclastname, studentbasiccompletename,
        studentbasicdob, studentbasicnameasadhar, studentbasicgender, studentbasiccountry, studentbasicphone,
        studentbasicnationality, studentbasicreligion, studentbasicactualcategory, studentbasiccaste,
        studentbasicadmissionunderNRI, studentbasicdisability, studentbasiccandidateidtype, studentbasiccandidateid,
        studentbasicblodgroup, studentbasicbirthplace, studentbasicmothertangue, studentbasicstate,
        studentbasicfamilyannualincome, studentbasiccol
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    `;

    // const studentbasicsslnum = "REG" + Date.now();
    // details.studentregid = studentbasicsslnum;
    const data = Object.values(details);
    db.query(sql, [...data], (err, result) => {
      if (err) {
        console.error("Database insert error:", err);
        reject({ error: "Database error", details: err });
      } else {
        resolve({
          message: "Student basic details added",
          id: result.insertId,
        });
      }
    });
  });
}

function insertStudentAddress(details) {
  console.log({ details });
  return new Promise((resolve, reject) => {
    const sql = `
      INSERT INTO stuenrolladdress (
        studentregid,
        stuaddressaddress1, stuaddressaddress2, stuaddressaddress3,
        stuaddresscountry, stuaddresspin, stuaddressstate, stuaddressdistrict,
        stuaddresstaluq, stuaddressvillage, stuaddressIsActive, stuaddressof
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    `;

    // Remove stuaddresssslnum if it's AUTO_INCREMENT in DB
    const data = [
      details.studentregid,
      details.stuaddressaddress1,
      details.stuaddressaddress2 || "",
      details.stuaddressaddress3 || "",
      details.stuaddresscountry,
      details.stuaddresspin,
      details.stuaddressstate,
      details.stuaddressdistrict,
      details.stuaddresstaluq,
      details.stuaddressvillage,
      details.stuaddressIsActive,
      details.stuaddressof,
    ];

    db.query(sql, data, (err, result) => {
      if (err) {
        console.error("Database insert error:", err);
        reject({ error: "Database error", details: err });
      } else {
        resolve({
          message: "Student address added",
          id: result.insertId,
        });
      }
    });
  });
}
function insertStudentParentGuardian(details) {
  console.log({ details });
  return new Promise((resolve, reject) => {
    const sql = `
      INSERT INTO stuparentguardian (
        studentregid,
        stuparentguardianName,
        stuparentguardianEmail,
        stuparentguardianMobile,
        stuparentguardianOccupation,
        stuparentguardianIDType,
        stuparentguardianIDNumber,
        stuparentguardianIsActive,
        stuparentguardianType
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
    `;

    const data = [
      details.studentregid,
      details.stuparentguardianName,
      details.stuparentguardianEmail,
      details.stuparentguardianMobile,
      details.stuparentguardianOccupation,
      details.stuparentguardianIDType,
      details.stuparentguardianIDNumber,
      details.stuparentguardianIsActive,
      details.stuparentguardianType,
    ];

    db.query(sql, data, (err, result) => {
      if (err) {
        console.error("Database insert error:", err);
        reject({ error: "Database error", details: err });
      } else {
        resolve({
          message: "Student parent/guardian details added",
          id: result.insertId,
        });
      }
    });
  });
}

scholarRouter.post("/research_studentdata", async (req, res) => {
  // console.log(req.body);
  const student = req.body;
  try {
    const extracted = {
      studentregid: student.studentbasicsslnum,
      studentbasicfirstname: student.studentbasicfirstname,
      studentbasiclastname: student.studentbasiclastname,
      studentbasiccompletename: student.studentbasiccompletename,
      studentbasicdob: student.studentbasicdob,
      studentbasicnameasadhar: student.studentbasicnameasadhar,
      studentbasicgender: student.studentbasicgender,
      studentbasiccountry: student.studentbasiccountry,
      studentbasicphone: student.studentbasicphone,
      studentbasicnationality: student.studentbasicnationality,
      studentbasicreligion: student.studentbasicreligion,
      studentbasicactualcategory: student.studentbasicactualcategory,
      studentbasiccaste: student.studentbasiccaste,
      studentbasicadmissionunderNRI: student.studentbasicadmissionunderNRI,
      studentbasicdisability: student.studentbasicdisability,
      studentbasiccandidateidtype: student.studentbasiccandidateidtype,
      studentbasiccandidateid: student.studentbasiccandidateid,
      studentbasicblodgroup: student.studentbasicblodgroup,
      studentbasicbirthplace: student.studentbasicbirthplace,
      studentbasicmothertangue: student.studentbasicmothertangue,
      studentbasicstate: student.studentbasicstate,
      studentbasicfamilyannualincome: student.studentbasicfamilyannualincome,
      studentbasiccol: null,
    };
    const addressDetails = req.body.stuEnrolladdress;
    const parentGuardianDetails = req.body.stuparentguardian;
    const studentbasicsslnum = "REG" + Date.now();
    // details.studentregid = studentbasicsslnum;
    const insertbasicRes = await insertStudentBasicDetails({
      ...extracted,
      studentregid: studentbasicsslnum,
    });
    if (insertbasicRes.error) {
      return res.status(500).json(insertbasicRes);
    }

    // 2. Insert all Addresses
    let addressResults = [];
    for (const addr of addressDetails) {
      const insertAddrRes = await insertStudentAddress({
        studentregid: studentbasicsslnum,
        ...addr,
      });
      if (insertAddrRes.error) {
        return res.status(500).json(insertAddrRes);
      }
      addressResults.push(insertAddrRes);
    }

    // 3. Insert all Parent/Guardians
    let parentGuardianResults = [];
    for (const guardian of parentGuardianDetails) {
      const insertParGurRes = await insertStudentParentGuardian({
        studentregid: studentbasicsslnum,
        ...guardian,
      });
      if (insertParGurRes.error) {
        return res.status(500).json(insertParGurRes);
      }
      parentGuardianResults.push(insertParGurRes);
    }

    // ✅ Success Response
    res.status(201).json({
      message: "Student details added successfully",
      studentId: insertbasicRes.id,
      addressIds: addressResults.map((r) => r.id),
      parentGuardianIds: parentGuardianResults.map((r) => r.id),
    });
  } catch (err) {
    console.error("Unexpected error:", err);
    res.status(500).json({
      error: "Unexpected server error",
      details: err.message || err,
    });
  }
});

scholarRouter.post("/add_scholar", (req, res) => {
  const { name, field_of_study } = req.body;
  const sql = "INSERT INTO scholars (name, field_of_study) VALUES (?, ?)";

  db.query(sql, [name, field_of_study], (err, result) => {
    if (err) {
      console.error("Database insert error:", err);
      return res.status(500).json({ error: "Database error" });
    }
    res
      .status(201)
      .json({ message: "Scholar added", scholarId: result.insertId });
  });
});

export default scholarRouter;
