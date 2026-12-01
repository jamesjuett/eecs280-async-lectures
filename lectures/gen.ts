import { CUSTOMIZE, DocRenderer, Exam, ExamSpecification } from "examma-ray";
import { ExamGenerator } from "examma-ray/dist/ExamGenerator";
import { DateTime } from "luxon";
import { INTRO } from "./lecture01/lecture01";
import { TYPES_AND_CONTROL_STRUCTURES } from "./lecture02/lecture02";
import { MACHINE_MODEL_PART_1 } from "./lecture03/lecture03";
import { MACHINE_MODEL_PART_2 } from "./lecture04/lecture04";
import { CONST_STRUCTS_AND_C_STYLE_ADTS } from "./lecture05/lecture05";
import { STREAMS_AND_IO } from "./lecture06/lecture06";
import { SP25_DEBUGGING } from "./Sp25_lec13/debugging";
import { ADTS_IN_CPP } from "./lecture08/lecture08";
import { OPERATOR_OVERLOADING_AND_INHERITANCE } from "./lecture09/lecture09";
import { POLYMORPHISM } from "./lecture10/lecture10";
import { CONTAINERS_AND_ITERATORS } from "./lecture13_5/lecture13_5";
import { ARRAYS_POINTER_ARITHMETIC_C_STRINGS } from "./lecture11/lecture11";
import { ARRAY_BASED_DATA_STRUCTURES } from "./lecture12/lec";
import { SORTED_VS_UNSORTED_DATA_STRUCTURES } from "./lecture13/lec";
import { DYNAMIC_MEMORY } from "./lecture14/lec";
import { RAII_AND_GROWABLE_CONTAINERS } from "./lecture15/lec";
import { DEEP_COPIES_AND_THE_BIG_THREE } from "./lecture16/lec";
import { LINKED_LISTS } from "./lecture17/lec";
import { LINKED_LIST_ITERATORS } from "./lecture18/lec";
import { FUNCTORS_AND_IMPOSTOR_SYNDROME } from "./lecture19/lec";
import { RECURSION } from "./lecture20/lec";
import { STRUCTURAL_RECURSION } from "./lecture21/lec";
import { BINARY_SEARCH_TREES } from "./lecture22/lec";
import { EXCEPTIONS } from "./lecture23/lec";
import dedent from "ts-dedent";
import { MK_BOTTOM_MESSAGE, MK_DOWNLOAD_MESSAGE, MK_QUESTIONS_MESSAGE, MK_SAVER_MESSAGE } from "../common/messages";
import { PROCEDURAL_ABSTRACTION } from "./lecture02_5/lecture02_5";

function addW24Warning(spec: ExamSpecification) {
  return CUSTOMIZE(spec, {
    mk_intructions: dedent`
      <div markdown="1" class="alert alert-danger">
        <p>Please note that this lecture has not yet been updated for Fall 2024. The sequence and content of several lectures will change significantly, so we recommend you do NOT work through them before they are updated. I'll try to get a few lectures ahead once the term starts.</p>
      </div>` +
    spec.mk_intructions
  });
}

const FAVICON_LINKS = `
<link rel="icon" type="image/png" href="/eecs280-async-lectures/favicon-96x96.png" sizes="96x96" />
<link rel="icon" type="image/svg+xml" href="/eecs280-async-lectures/favicon.svg" />
<link rel="shortcut icon" href="/eecs280-async-lectures/favicon.ico" />
<link rel="apple-touch-icon" sizes="180x180" href="/eecs280-async-lectures/apple-touch-icon.png" />
<meta name="apple-mobile-web-app-title" content="Async Lecs" />
<link rel="manifest" href="/eecs280-async-lectures/site.webmanifest" />
`;

export const LECTURE_SPECS = [
  { spec: INTRO                                    , id: "f26_lec_01"            , deadline: DateTime.fromISO("2026-08-31", {zone: "America/Detroit"}).plus({hours: 23, minutes: 59, seconds: 59}) },
  { spec: TYPES_AND_CONTROL_STRUCTURES             , id: "f26_lec_02"            , deadline: DateTime.fromISO("2026-09-02", {zone: "America/Detroit"}).plus({hours: 23, minutes: 59, seconds: 59}) },
  { spec: TYPES_AND_CONTROL_STRUCTURES             , id: "f26_lec_02_transfer"   , deadline: DateTime.fromISO("2026-09-02", {zone: "America/Detroit"}).plus({hours: 12, minutes: 0, seconds: 0}) },
  { spec: PROCEDURAL_ABSTRACTION                   , id: "f26_lec_03"            , deadline: DateTime.fromISO("2026-09-09", {zone: "America/Detroit"}).plus({hours: 23, minutes: 59, seconds: 59}) },
  { spec: PROCEDURAL_ABSTRACTION                   , id: "f26_lec_03_transfer"   , deadline: DateTime.fromISO("2026-09-09", {zone: "America/Detroit"}).plus({hours: 12, minutes: 0, seconds: 0}) },
  { spec: MACHINE_MODEL_PART_1                     , id: "f26_lec_04"            , deadline: DateTime.fromISO("2026-09-14", {zone: "America/Detroit"}).plus({hours: 23, minutes: 59, seconds: 59}) },
  { spec: MACHINE_MODEL_PART_1                     , id: "f26_lec_04_transfer"   , deadline: DateTime.fromISO("2026-09-14", {zone: "America/Detroit"}).plus({hours: 12, minutes: 0, seconds: 0}) },
  { spec: MACHINE_MODEL_PART_2                     , id: "f26_lec_05"            , deadline: DateTime.fromISO("2026-09-16", {zone: "America/Detroit"}).plus({hours: 23, minutes: 59, seconds: 59}) },
  { spec: MACHINE_MODEL_PART_2                     , id: "f26_lec_05_transfer"   , deadline: DateTime.fromISO("2026-09-16", {zone: "America/Detroit"}).plus({hours: 12, minutes: 0, seconds: 0}) },
  { spec: CONST_STRUCTS_AND_C_STYLE_ADTS           , id: "f26_lec_06"            , deadline: DateTime.fromISO("2026-09-21", {zone: "America/Detroit"}).plus({hours: 23, minutes: 59, seconds: 59}) },
  { spec: CONST_STRUCTS_AND_C_STYLE_ADTS           , id: "f26_lec_06_transfer"   , deadline: DateTime.fromISO("2026-09-21", {zone: "America/Detroit"}).plus({hours: 12, minutes: 0, seconds: 0}) },
  { spec: STREAMS_AND_IO                           , id: "f26_lec_07"            , deadline: DateTime.fromISO("2026-09-23", {zone: "America/Detroit"}).plus({hours: 23, minutes: 59, seconds: 59}) },
  { spec: STREAMS_AND_IO                           , id: "f26_lec_07_transfer"   , deadline: DateTime.fromISO("2026-09-23", {zone: "America/Detroit"}).plus({hours: 12, minutes: 0, seconds: 0}) },
  // { spec: PROCEDURAL_ABSTRACTION                                , deadline: DateTime.fromISO("2025-09-03", {zone: "America/Detroit"}).plus({hours: 23, minutes: 59, seconds: 59}) },
  // { spec: MACHINE_MODEL_PART_1                                  , deadline: DateTime.fromISO("2025-09-08", {zone: "America/Detroit"}).plus({hours: 23, minutes: 59, seconds: 59}) },
  { spec: ADTS_IN_CPP                              , id: "f26_lec_08"            , deadline: DateTime.fromISO("2026-09-28", {zone: "America/Detroit"}).plus({hours: 23, minutes: 59, seconds: 59}) },
  { spec: ADTS_IN_CPP                              , id: "f26_lec_08_transfer"   , deadline: DateTime.fromISO("2026-09-28", {zone: "America/Detroit"}).plus({hours: 12, minutes: 0, seconds: 0}) },
  { spec: OPERATOR_OVERLOADING_AND_INHERITANCE                  , id: "f26_lec_09"            , deadline: DateTime.fromISO("2026-09-30", {zone: "America/Detroit"}).plus({hours: 23, minutes: 59, seconds: 59}) },
  { spec: OPERATOR_OVERLOADING_AND_INHERITANCE                  , id: "f26_lec_09_transfer"   , deadline: DateTime.fromISO("2026-09-30", {zone: "America/Detroit"}).plus({hours: 12, minutes: 0, seconds: 0}) },
  { spec: POLYMORPHISM                                          , id: "f26_lec_10"            , deadline: DateTime.fromISO("2026-10-05", {zone: "America/Detroit"}).plus({hours: 23, minutes: 59, seconds: 59}) },
  { spec: POLYMORPHISM                                          , id: "f26_lec_10_transfer"   , deadline: DateTime.fromISO("2026-10-05", {zone: "America/Detroit"}).plus({hours: 12, minutes: 0, seconds: 0}) },
  { spec: ARRAYS_POINTER_ARITHMETIC_C_STRINGS                   , id: "f26_lec_11"            , deadline: DateTime.fromISO("2026-10-07", {zone: "America/Detroit"}).plus({hours: 23, minutes: 59, seconds: 59}) },
  { spec: ARRAYS_POINTER_ARITHMETIC_C_STRINGS                   , id: "f26_lec_11_transfer"   , deadline: DateTime.fromISO("2026-10-07", {zone: "America/Detroit"}).plus({hours: 12, minutes: 0, seconds: 0}) },
  { spec: ARRAY_BASED_DATA_STRUCTURES                           , id: "f26_lec_12"            , deadline: DateTime.fromISO("2026-10-12", {zone: "America/Detroit"}).plus({hours: 23, minutes: 59, seconds: 59}) },
  { spec: ARRAY_BASED_DATA_STRUCTURES                           , id: "f26_lec_12_transfer"   , deadline: DateTime.fromISO("2026-10-12", {zone: "America/Detroit"}).plus({hours: 12, minutes: 0, seconds: 0}) },
  { spec: SORTED_VS_UNSORTED_DATA_STRUCTURES                    , id: "f26_lec_13"            , deadline: DateTime.fromISO("2026-10-14", {zone: "America/Detroit"}).plus({hours: 23, minutes: 59, seconds: 59}) },
  { spec: SORTED_VS_UNSORTED_DATA_STRUCTURES                    , id: "f26_lec_13_transfer"   , deadline: DateTime.fromISO("2026-10-14", {zone: "America/Detroit"}).plus({hours: 12, minutes: 0, seconds: 0}) },
  { spec: CONTAINERS_AND_ITERATORS                              , id: "f26_lec_14"            , deadline: DateTime.fromISO("2026-10-21", {zone: "America/Detroit"}).plus({hours: 23, minutes: 59, seconds: 59}) },
  { spec: CONTAINERS_AND_ITERATORS                              , id: "f26_lec_14_transfer"   , deadline: DateTime.fromISO("2026-10-21", {zone: "America/Detroit"}).plus({hours: 12, minutes: 0, seconds: 0}) },
  { spec: DYNAMIC_MEMORY                                        , id: "f26_lec_15"            , deadline: DateTime.fromISO("2026-10-26", {zone: "America/Detroit"}).plus({hours: 23, minutes: 59, seconds: 59}) },
  { spec: DYNAMIC_MEMORY                                        , id: "f26_lec_15_transfer"   , deadline: DateTime.fromISO("2026-10-26", {zone: "America/Detroit"}).plus({hours: 12, minutes: 0, seconds: 0}) },
  { spec: RAII_AND_GROWABLE_CONTAINERS                          , id: "f26_lec_16"            , deadline: DateTime.fromISO("2026-10-28", {zone: "America/Detroit"}).plus({hours: 23, minutes: 59, seconds: 59}) },
  { spec: RAII_AND_GROWABLE_CONTAINERS                          , id: "f26_lec_16_transfer"   , deadline: DateTime.fromISO("2026-10-28", {zone: "America/Detroit"}).plus({hours: 12, minutes: 0, seconds: 0}) },
  { spec: DEEP_COPIES_AND_THE_BIG_THREE                         , id: "f26_lec_17"            , deadline: DateTime.fromISO("2026-11-05", {zone: "America/Detroit"}).plus({hours: 23, minutes: 59, seconds: 59}) },
  { spec: DEEP_COPIES_AND_THE_BIG_THREE                         , id: "f26_lec_17_transfer"   , deadline: DateTime.fromISO("2026-11-04", {zone: "America/Detroit"}).plus({hours: 12, minutes: 0, seconds: 0}) },
  { spec: LINKED_LISTS                                          , id: "f26_lec_18"            , deadline: DateTime.fromISO("2026-11-09", {zone: "America/Detroit"}).plus({hours: 23, minutes: 59, seconds: 59}) },
  { spec: LINKED_LISTS                                          , id: "f26_lec_18_transfer"   , deadline: DateTime.fromISO("2026-11-09", {zone: "America/Detroit"}).plus({hours: 12, minutes: 0, seconds: 0}) },
  { spec: LINKED_LIST_ITERATORS                                 , id: "f26_lec_19"            , deadline: DateTime.fromISO("2026-11-11", {zone: "America/Detroit"}).plus({hours: 23, minutes: 59, seconds: 59}) },
  { spec: LINKED_LIST_ITERATORS                                 , id: "f26_lec_19_transfer"   , deadline: DateTime.fromISO("2026-11-11", {zone: "America/Detroit"}).plus({hours: 12, minutes: 0, seconds: 0}) },
  { spec: FUNCTORS_AND_IMPOSTOR_SYNDROME                        , id: "f26_lec_20"            , deadline: DateTime.fromISO("2026-11-16", {zone: "America/Detroit"}).plus({hours: 23, minutes: 59, seconds: 59}) },
  { spec: FUNCTORS_AND_IMPOSTOR_SYNDROME                        , id: "f26_lec_20_transfer"   , deadline: DateTime.fromISO("2026-11-16", {zone: "America/Detroit"}).plus({hours: 12, minutes: 0, seconds: 0}) },
  { spec: RECURSION                                             , id: "f26_lec_21"            , deadline: DateTime.fromISO("2026-11-18", {zone: "America/Detroit"}).plus({hours: 23, minutes: 59, seconds: 59}) },
  { spec: RECURSION                                             , id: "f26_lec_21_transfer"   , deadline: DateTime.fromISO("2026-11-18", {zone: "America/Detroit"}).plus({hours: 12, minutes: 0, seconds: 0}) },
  { spec: STRUCTURAL_RECURSION                                  , id: "f26_lec_22"            , deadline: DateTime.fromISO("2026-11-23", {zone: "America/Detroit"}).plus({hours: 23, minutes: 59, seconds: 59}) },
  { spec: STRUCTURAL_RECURSION                                  , id: "f26_lec_22_transfer"   , deadline: DateTime.fromISO("2026-11-23", {zone: "America/Detroit"}).plus({hours: 12, minutes: 0, seconds: 0}) },
  { spec: BINARY_SEARCH_TREES                                   , id: "f26_lec_23"            , deadline: DateTime.fromISO("2026-11-30", {zone: "America/Detroit"}).plus({hours: 23, minutes: 59, seconds: 59}) },
  { spec: BINARY_SEARCH_TREES                                   , id: "f26_lec_23_transfer"   , deadline: DateTime.fromISO("2026-11-30", {zone: "America/Detroit"}).plus({hours: 12, minutes: 0, seconds: 0}) },
  { spec: EXCEPTIONS                                            , id: "f26_lec_24"            , deadline: DateTime.fromISO("2026-12-02", {zone: "America/Detroit"}).plus({hours: 23, minutes: 59, seconds: 59}) },
  { spec: EXCEPTIONS                                            , id: "f26_lec_24_transfer"   , deadline: DateTime.fromISO("2026-12-02", {zone: "America/Detroit"}).plus({hours: 12, minutes: 0, seconds: 0}) },
].map((lec, i) => {
  let spec = CUSTOMIZE(lec.spec, {
    exam_id: lec.id,
    mk_intructions: FAVICON_LINKS + lec.spec.mk_intructions,
    mk_questions_message: MK_QUESTIONS_MESSAGE,
    mk_bottom_message: MK_BOTTOM_MESSAGE,
    mk_download_message: MK_DOWNLOAD_MESSAGE,
    mk_saver_message: MK_SAVER_MESSAGE,
    allow_clientside_content: true,
  });

  spec = CUSTOMIZE(spec, {
    credentials_strategy: {
      strategy: "google_local",
      client_id: "444801118749-m2g9gl3gvvkh5ru959dmka0lsk94d9uq.apps.googleusercontent.com",
      // client_id: "444801118749-099920plmkl1s5n5u563pbmu71lo4bot.apps.googleusercontent.com",
      auth_endpoint: "https://examma-ray.eecs.umich.edu/public_api/participation/auth/",
      message: "Sign in with your @umich.edu Google account to earn participation credit for completing embedded exercises."
    },
    completion: {
      threshold: 1,
      tooltip: "",
      endpoints: {
        check: "https://examma-ray.eecs.umich.edu/public_api/participation/me/",
        submit: "https://examma-ray.eecs.umich.edu/public_api/participation/me/",
        // check: "https://localhost/public_api/participation/me/",
        // submit: "https://localhost/public_api/participation/me/",
      },
      local_deadline: lec.deadline && {
        when: lec.deadline,
        grace_minutes: 5
      }
    }
  });

  return spec;
});


LECTURE_SPECS.forEach(lec => {

  const generator = new ExamGenerator(Exam.create(lec), {
    uuid_strategy: "plain",
  });
  
  generator.assignExams([
    {name: "eecs280", uniqname: "eecs280"}
  ]),

  generator.writeAll(new DocRenderer());
});

