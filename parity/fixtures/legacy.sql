--
-- PostgreSQL database dump
--


-- Dumped from database version 16.16 (Ubuntu 16.16-1.pgdg22.04+1)
-- Dumped by pg_dump version 16.16 (Ubuntu 16.16-1.pgdg22.04+1)

SET statement_timeout = 0;
SET lock_timeout = 0;
SET idle_in_transaction_session_timeout = 0;
SET client_encoding = 'SQL_ASCII';
SET standard_conforming_strings = on;
SELECT pg_catalog.set_config('search_path', '', false);
SET check_function_bodies = false;
SET xmloption = content;
SET client_min_messages = warning;
SET row_security = off;

SET default_tablespace = '';

SET default_table_access_method = heap;

--
-- Name: address; Type: TABLE; Schema: public; Owner: -
--

CREATE TABLE public.address (
    id integer NOT NULL,
    country_id integer,
    client_id integer,
    city character varying(255) DEFAULT NULL::character varying,
    region character varying(255) DEFAULT NULL::character varying,
    district character varying(255) DEFAULT NULL::character varying,
    post_code character varying(255) DEFAULT NULL::character varying,
    street character varying(255) DEFAULT NULL::character varying,
    building character varying(255) DEFAULT NULL::character varying,
    apartment character varying(255) DEFAULT NULL::character varying,
    comment character varying(255) DEFAULT NULL::character varying,
    created_at timestamp(0) without time zone NOT NULL,
    updated_at timestamp(0) without time zone NOT NULL,
    created_by character varying(255) DEFAULT NULL::character varying,
    updated_by character varying(255) DEFAULT NULL::character varying,
    is_active boolean NOT NULL
);


--
-- Name: address_id_seq; Type: SEQUENCE; Schema: public; Owner: -
--

CREATE SEQUENCE public.address_id_seq
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


--
-- Name: client; Type: TABLE; Schema: public; Owner: -
--

CREATE TABLE public.client (
    id integer NOT NULL,
    name character varying(255) NOT NULL,
    description text,
    username character varying(255) NOT NULL,
    password character varying(64) NOT NULL,
    token text,
    token_created_at timestamp(0) without time zone DEFAULT NULL::timestamp without time zone,
    created_at timestamp(0) without time zone NOT NULL,
    updated_at timestamp(0) without time zone NOT NULL,
    created_by character varying(255) DEFAULT NULL::character varying,
    updated_by character varying(255) DEFAULT NULL::character varying,
    is_active boolean NOT NULL
);


--
-- Name: client_id_seq; Type: SEQUENCE; Schema: public; Owner: -
--

CREATE SEQUENCE public.client_id_seq
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


--
-- Name: client_label; Type: TABLE; Schema: public; Owner: -
--

CREATE TABLE public.client_label (
    client_id integer NOT NULL,
    label_id integer NOT NULL
);


--
-- Name: contact; Type: TABLE; Schema: public; Owner: -
--

CREATE TABLE public.contact (
    id integer NOT NULL,
    contact_type_id integer,
    client_id integer,
    value character varying(255) NOT NULL,
    created_at timestamp(0) without time zone NOT NULL,
    updated_at timestamp(0) without time zone NOT NULL,
    created_by character varying(255) DEFAULT NULL::character varying,
    updated_by character varying(255) DEFAULT NULL::character varying,
    is_active boolean NOT NULL
);


--
-- Name: contact_id_seq; Type: SEQUENCE; Schema: public; Owner: -
--

CREATE SEQUENCE public.contact_id_seq
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


--
-- Name: contact_type; Type: TABLE; Schema: public; Owner: -
--

CREATE TABLE public.contact_type (
    id integer NOT NULL,
    name character varying(255) NOT NULL,
    created_at timestamp(0) without time zone NOT NULL,
    updated_at timestamp(0) without time zone NOT NULL,
    created_by character varying(255) DEFAULT NULL::character varying,
    updated_by character varying(255) DEFAULT NULL::character varying,
    is_active boolean NOT NULL
);


--
-- Name: contact_type_id_seq; Type: SEQUENCE; Schema: public; Owner: -
--

CREATE SEQUENCE public.contact_type_id_seq
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


--
-- Name: country; Type: TABLE; Schema: public; Owner: -
--

CREATE TABLE public.country (
    id integer NOT NULL,
    name character varying(255) NOT NULL,
    created_at timestamp(0) without time zone NOT NULL,
    updated_at timestamp(0) without time zone NOT NULL,
    created_by character varying(255) DEFAULT NULL::character varying,
    updated_by character varying(255) DEFAULT NULL::character varying,
    is_active boolean NOT NULL
);


--
-- Name: country_id_seq; Type: SEQUENCE; Schema: public; Owner: -
--

CREATE SEQUENCE public.country_id_seq
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


--
-- Name: doctrine_migration_versions; Type: TABLE; Schema: public; Owner: -
--

CREATE TABLE public.doctrine_migration_versions (
    version character varying(191) NOT NULL,
    executed_at timestamp(0) without time zone DEFAULT NULL::timestamp without time zone,
    execution_time integer
);


--
-- Name: document; Type: TABLE; Schema: public; Owner: -
--

CREATE TABLE public.document (
    id integer NOT NULL,
    client_id integer,
    name character varying(255) NOT NULL,
    created_at timestamp(0) without time zone NOT NULL,
    updated_at timestamp(0) without time zone NOT NULL,
    created_by character varying(255) DEFAULT NULL::character varying,
    updated_by character varying(255) DEFAULT NULL::character varying,
    is_active boolean NOT NULL
);


--
-- Name: document_file; Type: TABLE; Schema: public; Owner: -
--

CREATE TABLE public.document_file (
    document_id integer NOT NULL,
    file_id integer NOT NULL
);


--
-- Name: document_id_seq; Type: SEQUENCE; Schema: public; Owner: -
--

CREATE SEQUENCE public.document_id_seq
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


--
-- Name: file; Type: TABLE; Schema: public; Owner: -
--

CREATE TABLE public.file (
    id integer NOT NULL,
    content_url character varying(255) DEFAULT NULL::character varying,
    size character varying(255) DEFAULT NULL::character varying,
    mime_type character varying(255) DEFAULT NULL::character varying,
    original_name character varying(255) DEFAULT NULL::character varying,
    created_at timestamp(0) without time zone NOT NULL,
    updated_at timestamp(0) without time zone NOT NULL,
    created_by character varying(255) DEFAULT NULL::character varying,
    updated_by character varying(255) DEFAULT NULL::character varying,
    is_active boolean NOT NULL
);


--
-- Name: file_id_seq; Type: SEQUENCE; Schema: public; Owner: -
--

CREATE SEQUENCE public.file_id_seq
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


--
-- Name: group; Type: TABLE; Schema: public; Owner: -
--

CREATE TABLE public."group" (
    id integer NOT NULL,
    name character varying(255) NOT NULL,
    created_at timestamp(0) without time zone NOT NULL,
    updated_at timestamp(0) without time zone NOT NULL,
    created_by character varying(255) DEFAULT NULL::character varying,
    updated_by character varying(255) DEFAULT NULL::character varying,
    is_active boolean NOT NULL
);


--
-- Name: group_id_seq; Type: SEQUENCE; Schema: public; Owner: -
--

CREATE SEQUENCE public.group_id_seq
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


--
-- Name: group_role; Type: TABLE; Schema: public; Owner: -
--

CREATE TABLE public.group_role (
    group_id integer NOT NULL,
    role_id integer NOT NULL
);


--
-- Name: history; Type: TABLE; Schema: public; Owner: -
--

CREATE TABLE public.history (
    id integer NOT NULL,
    action character varying(8) NOT NULL,
    logged_at timestamp(0) without time zone NOT NULL,
    object_id character varying(64) DEFAULT NULL::character varying,
    object_class character varying(255) NOT NULL,
    version integer NOT NULL,
    data text,
    username character varying(255) DEFAULT NULL::character varying
);


--
-- Name: COLUMN history.data; Type: COMMENT; Schema: public; Owner: -
--

COMMENT ON COLUMN public.history.data IS '(DC2Type:array)';


--
-- Name: history_id_seq; Type: SEQUENCE; Schema: public; Owner: -
--

CREATE SEQUENCE public.history_id_seq
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


--
-- Name: label; Type: TABLE; Schema: public; Owner: -
--

CREATE TABLE public.label (
    id integer NOT NULL,
    name character varying(255) NOT NULL,
    created_at timestamp(0) without time zone NOT NULL,
    updated_at timestamp(0) without time zone NOT NULL,
    created_by character varying(255) DEFAULT NULL::character varying,
    updated_by character varying(255) DEFAULT NULL::character varying,
    is_active boolean NOT NULL
);


--
-- Name: label_id_seq; Type: SEQUENCE; Schema: public; Owner: -
--

CREATE SEQUENCE public.label_id_seq
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


--
-- Name: language; Type: TABLE; Schema: public; Owner: -
--

CREATE TABLE public.language (
    id integer NOT NULL,
    name character varying(255) NOT NULL,
    code character varying(255) NOT NULL,
    created_at timestamp(0) without time zone NOT NULL,
    updated_at timestamp(0) without time zone NOT NULL,
    created_by character varying(255) DEFAULT NULL::character varying,
    updated_by character varying(255) DEFAULT NULL::character varying,
    is_active boolean NOT NULL
);


--
-- Name: language_id_seq; Type: SEQUENCE; Schema: public; Owner: -
--

CREATE SEQUENCE public.language_id_seq
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


--
-- Name: module; Type: TABLE; Schema: public; Owner: -
--

CREATE TABLE public.module (
    id integer NOT NULL,
    name character varying(255) NOT NULL,
    created_at timestamp(0) without time zone NOT NULL,
    updated_at timestamp(0) without time zone NOT NULL,
    created_by character varying(255) DEFAULT NULL::character varying,
    updated_by character varying(255) DEFAULT NULL::character varying,
    is_active boolean NOT NULL
);


--
-- Name: module_id_seq; Type: SEQUENCE; Schema: public; Owner: -
--

CREATE SEQUENCE public.module_id_seq
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


--
-- Name: project; Type: TABLE; Schema: public; Owner: -
--

CREATE TABLE public.project (
    id integer NOT NULL,
    client_id integer,
    status_id integer,
    type_id integer,
    name character varying(255) NOT NULL,
    description text,
    created_at timestamp(0) without time zone NOT NULL,
    updated_at timestamp(0) without time zone NOT NULL,
    created_by character varying(255) DEFAULT NULL::character varying,
    updated_by character varying(255) DEFAULT NULL::character varying,
    is_active boolean NOT NULL
);


--
-- Name: project_document; Type: TABLE; Schema: public; Owner: -
--

CREATE TABLE public.project_document (
    project_id integer NOT NULL,
    document_id integer NOT NULL
);


--
-- Name: project_id_seq; Type: SEQUENCE; Schema: public; Owner: -
--

CREATE SEQUENCE public.project_id_seq
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


--
-- Name: project_status; Type: TABLE; Schema: public; Owner: -
--

CREATE TABLE public.project_status (
    id integer NOT NULL,
    name character varying(255) NOT NULL,
    created_at timestamp(0) without time zone NOT NULL,
    updated_at timestamp(0) without time zone NOT NULL,
    created_by character varying(255) DEFAULT NULL::character varying,
    updated_by character varying(255) DEFAULT NULL::character varying,
    is_active boolean NOT NULL
);


--
-- Name: project_status_id_seq; Type: SEQUENCE; Schema: public; Owner: -
--

CREATE SEQUENCE public.project_status_id_seq
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


--
-- Name: project_type; Type: TABLE; Schema: public; Owner: -
--

CREATE TABLE public.project_type (
    id integer NOT NULL,
    name character varying(255) NOT NULL,
    created_at timestamp(0) without time zone NOT NULL,
    updated_at timestamp(0) without time zone NOT NULL,
    created_by character varying(255) DEFAULT NULL::character varying,
    updated_by character varying(255) DEFAULT NULL::character varying,
    is_active boolean NOT NULL
);


--
-- Name: project_type_id_seq; Type: SEQUENCE; Schema: public; Owner: -
--

CREATE SEQUENCE public.project_type_id_seq
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


--
-- Name: refresh_tokens; Type: TABLE; Schema: public; Owner: -
--

CREATE TABLE public.refresh_tokens (
    id integer NOT NULL,
    refresh_token character varying(128) NOT NULL,
    username character varying(255) NOT NULL,
    valid timestamp(0) without time zone NOT NULL
);


--
-- Name: refresh_tokens_id_seq; Type: SEQUENCE; Schema: public; Owner: -
--

CREATE SEQUENCE public.refresh_tokens_id_seq
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


--
-- Name: role; Type: TABLE; Schema: public; Owner: -
--

CREATE TABLE public.role (
    id integer NOT NULL,
    module_id integer,
    name character varying(255) NOT NULL,
    role character varying(255) NOT NULL,
    created_at timestamp(0) without time zone NOT NULL,
    updated_at timestamp(0) without time zone NOT NULL,
    created_by character varying(255) DEFAULT NULL::character varying,
    updated_by character varying(255) DEFAULT NULL::character varying,
    is_active boolean NOT NULL
);


--
-- Name: role_id_seq; Type: SEQUENCE; Schema: public; Owner: -
--

CREATE SEQUENCE public.role_id_seq
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


--
-- Name: task; Type: TABLE; Schema: public; Owner: -
--

CREATE TABLE public.task (
    id integer NOT NULL,
    project_id integer NOT NULL,
    assignee_id integer,
    status_id integer,
    name character varying(255) NOT NULL,
    description text,
    deadline date NOT NULL,
    time_estimated double precision DEFAULT '0'::double precision NOT NULL,
    time_spent double precision DEFAULT '0'::double precision NOT NULL,
    google_event_id character varying(255) DEFAULT NULL::character varying,
    created_at timestamp(0) without time zone NOT NULL,
    updated_at timestamp(0) without time zone NOT NULL,
    created_by character varying(255) DEFAULT NULL::character varying,
    updated_by character varying(255) DEFAULT NULL::character varying,
    is_active boolean NOT NULL
);


--
-- Name: task_id_seq; Type: SEQUENCE; Schema: public; Owner: -
--

CREATE SEQUENCE public.task_id_seq
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


--
-- Name: task_status; Type: TABLE; Schema: public; Owner: -
--

CREATE TABLE public.task_status (
    id integer NOT NULL,
    name character varying(255) NOT NULL,
    created_at timestamp(0) without time zone NOT NULL,
    updated_at timestamp(0) without time zone NOT NULL,
    created_by character varying(255) DEFAULT NULL::character varying,
    updated_by character varying(255) DEFAULT NULL::character varying,
    is_active boolean NOT NULL
);


--
-- Name: task_status_id_seq; Type: SEQUENCE; Schema: public; Owner: -
--

CREATE SEQUENCE public.task_status_id_seq
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


--
-- Name: user; Type: TABLE; Schema: public; Owner: -
--

CREATE TABLE public."user" (
    id integer NOT NULL,
    language_id integer,
    username character varying(255) NOT NULL,
    password character varying(64) NOT NULL,
    name character varying(255) NOT NULL,
    email character varying(255) NOT NULL,
    is_google_sync_enabled boolean,
    google_access_token text,
    google_calendars text,
    google_calendar_id character varying(255) DEFAULT NULL::character varying,
    created_at timestamp(0) without time zone NOT NULL,
    updated_at timestamp(0) without time zone NOT NULL,
    created_by character varying(255) DEFAULT NULL::character varying,
    updated_by character varying(255) DEFAULT NULL::character varying,
    is_active boolean NOT NULL
);


--
-- Name: user_group; Type: TABLE; Schema: public; Owner: -
--

CREATE TABLE public.user_group (
    user_id integer NOT NULL,
    group_id integer NOT NULL
);


--
-- Name: user_id_seq; Type: SEQUENCE; Schema: public; Owner: -
--

CREATE SEQUENCE public.user_id_seq
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


--
-- Data for Name: address; Type: TABLE DATA; Schema: public; Owner: -
--

COPY public.address (id, country_id, client_id, city, region, district, post_code, street, building, apartment, comment, created_at, updated_at, created_by, updated_by, is_active) FROM stdin;
1	3	5	Eloyton	4800 Rippin Ferry\nStoneview, CT 10026	97438 Olson Circles\nEast Savionberg, AZ 60532-8116	88122-7732	75065 Agnes Lake	135	171	Deion Braun DVM	2024-01-15 10:00:00	2024-01-15 10:00:00	\N	\N	t
2	3	2	Breitenbergland	8886 Fay Crossing\nNathenside, MS 17926	27681 Kohler Pass Apt. 520\nSouth Bridgette, AK 47706	54654	48292 Steuber Pike	107	90	Curtis Olson	2024-01-15 10:00:00	2024-01-15 10:00:00	\N	\N	t
3	4	5	North Velda	87684 Susie Wells\nDevinmouth, NY 24184	8544 Vinnie Mission\nNew Dayana, CA 29933	57276	31678 Ford Garden	189	78	Elijah Schmidt	2024-01-15 10:00:00	2024-01-15 10:00:00	\N	\N	t
4	4	5	Lourdesfort	63237 Nikolaus Dale Apt. 568\nNew Michaelaton, DE 42957-0038	743 Schamberger Grove Apt. 347\nSpinkastad, WY 98882-8419	42000-5748	5945 Torp Center	147	110	Brandy White	2024-01-15 10:00:00	2024-01-15 10:00:00	\N	\N	t
5	1	5	Keyonmouth	8984 Evangeline Road\nWest Precious, SC 02553	821 Russel Mews\nLake Laverne, MS 21031-9677	74906	60435 Johnston Passage	12	53	Aliyah Emard	2024-01-15 10:00:00	2024-01-15 10:00:00	\N	\N	t
6	4	9	New Elfriedahaven	685 Lueilwitz Estate\nLake Derick, ME 74023-5172	446 Reta Centers\nFeilbury, MS 74720-6505	17628-3517	491 Jaren Circles	143	81	Dr. Sandra Lind Sr.	2024-01-15 10:00:00	2024-01-15 10:00:00	\N	\N	t
7	2	7	Mohammadburgh	8006 Josue Ramp Apt. 601\nClemmieton, WA 01504	10178 Tianna Stream Apt. 697\nLeuschkehaven, KY 67962	86200-0995	33645 Paolo Isle Suite 230	55	115	Milan Bernier	2024-01-15 10:00:00	2024-01-15 10:00:00	\N	\N	t
8	1	8	East Marlee	496 Dibbert Pine\nPort Kianachester, AZ 05590-7654	46882 Hector Canyon Suite 393\nLake Tyrese, ME 27534-3845	87442-9700	865 Jeramy Expressway	175	95	Miss Tania Marvin PhD	2024-01-15 10:00:00	2024-01-15 10:00:00	\N	\N	t
9	2	4	Ryanborough	5138 Garland Ville\nStromanville, MA 14223-2805	90482 Towne Falls Apt. 278\nLake Stefanieview, MS 85432	24541-6650	2890 Andy Overpass Apt. 714	102	91	Barbara Ondricka	2024-01-15 10:00:00	2024-01-15 10:00:00	\N	\N	t
10	4	2	Hegmannfort	99348 Santina Path Suite 875\nWunschmouth, MA 62788	4503 Reilly Isle\nLegrosshire, GA 27832	59080-0149	83227 Madeline Key	92	65	Joy Stracke	2024-01-15 10:00:00	2024-01-15 10:00:00	\N	\N	t
11	4	8	South Trudie	622 Waelchi Fords\nLake Sienna, NE 63226	847 Kayli Prairie\nBobbieborough, CT 89358	99151-6593	70494 Goodwin Causeway Apt. 580	40	69	General Williamson	2024-01-15 10:00:00	2024-01-15 10:00:00	\N	\N	t
12	1	5	Wymanshire	5608 Francesca Spur Suite 620\nRunteland, PA 34889	919 Reinger Well Suite 034\nWillischester, NE 86049	12007	27390 Stark Locks Apt. 204	139	83	Kari Hilpert	2024-01-15 10:00:00	2024-01-15 10:00:00	\N	\N	t
13	5	1	Baumbachland	37806 Everette Views Apt. 787\nSouth Aditya, CA 04767	25761 Lamar Way\nAdamton, CO 68668-0455	58674	21750 Koss Prairie	169	175	Antonietta Hudson	2024-01-15 10:00:00	2024-01-15 10:00:00	\N	\N	t
14	1	5	North Rodrigotown	4239 Ryan Valleys Apt. 307\nAnnabelside, MN 69845-5128	22178 Tromp Cove Apt. 224\nFordland, NH 33830	62127-6407	639 Simone Rest Apt. 440	124	103	Jadyn Murazik	2024-01-15 10:00:00	2024-01-15 10:00:00	\N	\N	t
15	2	9	West Evelyn	22263 Torrey Streets\nBodestad, NE 98603	172 Anabelle Turnpike\nWest Annabellmouth, NH 12640-9215	20804	2242 Lindgren Track	170	189	Kayli Schinner	2024-01-15 10:00:00	2024-01-15 10:00:00	\N	\N	t
16	1	7	Modestoview	2012 Herminio Views\nJaylonhaven, WA 34119	137 Abernathy Manor\nPort Janelle, MN 41290	80331	799 Mariano Drives	20	35	Eino Buckridge	2024-01-15 10:00:00	2024-01-15 10:00:00	\N	\N	t
17	3	9	Janelleview	7157 Schimmel Neck Suite 007\nSimonisstad, NV 26334	7048 Jerel Corners\nSkylahaven, CO 69703	62233-1741	7810 Glover Extension	188	74	Lolita Mertz	2024-01-15 10:00:00	2024-01-15 10:00:00	\N	\N	t
18	5	8	Port Carmel	1592 Douglas Junctions\nAnahibury, HI 14574	5457 Terry Vista\nNew Lowell, MN 16614-6995	70895	27172 Hermina Squares	196	82	Oran Wolff	2024-01-15 10:00:00	2024-01-15 10:00:00	\N	\N	t
19	3	8	Roweburgh	117 Shakira Point\nLake Nakiaberg, NE 57782	2348 Manuela Meadow\nOkunevachester, SC 51672-0411	73514	9089 Kelvin Light Apt. 354	178	156	Bria Simonis	2024-01-15 10:00:00	2024-01-15 10:00:00	\N	\N	t
20	3	7	North Diegomouth	832 Emerald Heights Apt. 772\nDeanland, AZ 96889	874 Justina Crescent Apt. 864\nO'Connellfort, RI 97814-1855	29944	73456 Kamille Springs	83	136	Raleigh Bednar	2024-01-15 10:00:00	2024-01-15 10:00:00	\N	\N	t
21	4	6	East Siennaport	470 Wilfredo Rapids\nPort Amaya, KS 20707	55421 Vinnie Prairie\nKihnton, OH 26973	21240	648 Johnson Orchard Suite 111	108	33	Chadrick Weber	2024-01-15 10:00:00	2024-01-15 10:00:00	\N	\N	t
22	1	2	South Oranton	23579 Johnson Tunnel\nNorachester, MD 18209-0472	1466 Reggie Flats\nRodgertown, AZ 76301	67969-3883	48195 Labadie Streets Apt. 070	161	128	Carley Hammes	2024-01-15 10:00:00	2024-01-15 10:00:00	\N	\N	t
23	2	9	East Sofiachester	37096 Elijah Squares\nPort Bryonmouth, DE 25561-8065	573 Hane Burgs\nCitlallifurt, NY 74739	53262-3573	52083 Nicklaus Alley Apt. 168	96	52	Merle Haag III	2024-01-15 10:00:00	2024-01-15 10:00:00	\N	\N	t
24	2	10	Lake Evaport	24459 Kessler Fort\nNew Jada, WI 68222-7278	6330 Helene Station Suite 980\nBergnaumside, ND 61264	74317	4542 Breanna Spur Suite 889	42	156	Dr. Lawson VonRueden	2024-01-15 10:00:00	2024-01-15 10:00:00	\N	\N	t
25	1	5	Macejkovicton	12661 Zola Orchard\nJeanneton, NY 92734-9770	40978 Murazik Road Apt. 605\nLake Titus, WI 10716-0260	43855-0734	939 Annamae Village Suite 373	178	36	Hollis Schowalter	2024-01-15 10:00:00	2024-01-15 10:00:00	\N	\N	t
26	3	1	West Adelaland	7638 Enrique Gateway\nNorth Lexishire, FL 54189-0233	8548 Von Views Suite 546\nLake Rooseveltville, CT 55489	34149-0115	51442 Bartoletti Trail	87	65	Alexzander Nienow	2024-01-15 10:00:00	2024-01-15 10:00:00	\N	\N	t
27	5	9	Port Earlene	84026 Linnie Burg Suite 078\nWest Eric, CA 61546-6839	497 Tianna Ridge\nNorth Lorimouth, TN 12879	31617-2585	699 Rohan Stravenue	100	64	Green Herman	2024-01-15 10:00:00	2024-01-15 10:00:00	\N	\N	t
28	5	3	Halvorsontown	912 Smitham Vista Apt. 292\nKubton, ID 39924	17829 Raul Spring\nKristoferberg, MT 69549-8725	40537	22095 Josiah Springs Apt. 915	173	50	Justina Mills	2024-01-15 10:00:00	2024-01-15 10:00:00	\N	\N	t
29	2	9	West Alisonshire	795 Elenora Cape\nNew Delilah, VT 47651-1450	3952 Davis Manor Suite 937\nPort Mckennafurt, WI 27605-2481	53516	6757 Chase Greens Apt. 247	190	9	Gerry Kemmer II	2024-01-15 10:00:00	2024-01-15 10:00:00	\N	\N	t
30	1	2	Chasebury	4838 Langosh Tunnel\nFabiolahaven, WI 31959	826 Meredith Well Suite 998\nRosenbaumborough, MT 44622-8490	92155	6428 Ratke Dale	98	85	Leonardo Jast II	2024-01-15 10:00:00	2024-01-15 10:00:00	\N	\N	t
31	2	6	Jessicaborough	36170 Kaycee Dale\nKevinton, IL 30715	4461 Lew Center Apt. 740\nSouth Crystalberg, NM 34292	56574-6919	5801 Hoppe Harbors Apt. 159	188	94	Chance O'Kon	2024-01-15 10:00:00	2024-01-15 10:00:00	\N	\N	t
32	5	10	Bartonburgh	58472 Burnice Point Apt. 240\nNorth Jeramie, ID 39097	58548 Hayes Squares Suite 608\nEast Davinview, NH 01393-9948	65623-6509	433 Sally Islands	178	30	Zachery Mueller	2024-01-15 10:00:00	2024-01-15 10:00:00	\N	\N	t
33	2	9	Lake Helene	865 Jenkins Causeway\nNorth Clemmie, VA 17987	370 Astrid Well\nLake Tatyanaview, NC 37608	00586-9417	6682 Doyle Via	127	193	Mrs. Nadia Kuphal IV	2024-01-15 10:00:00	2024-01-15 10:00:00	\N	\N	t
34	4	3	Yasmeenborough	4708 Jakubowski Circles Suite 743\nSouth Elinore, OR 31739-1484	7443 Mallie Meadows Suite 441\nNorth Cyrusville, ME 74290	18477	6195 Quitzon Green	182	128	Jocelyn Von	2024-01-15 10:00:00	2024-01-15 10:00:00	\N	\N	t
35	5	10	Jabarimouth	8724 Candido Valleys Apt. 249\nRobelton, NY 20272-2022	4058 Koch Ramp Apt. 424\nJacobifort, MD 04379-3270	90735-6587	209 Noel Throughway Apt. 077	183	10	Dr. Sally Kuvalis DDS	2024-01-15 10:00:00	2024-01-15 10:00:00	\N	\N	t
36	3	10	North Carmela	58932 Wilhelm Vista\nYadiraborough, AK 20231-1768	6832 Grover Centers\nKodyview, SD 97348-6648	41326-1348	76371 Chelsie Vista Suite 630	72	138	Dr. Gavin Borer	2024-01-15 10:00:00	2024-01-15 10:00:00	\N	\N	t
37	5	8	Armstrongberg	73664 Frami Manors\nEast Constantinberg, NM 43222	179 Hammes Squares\nNorth Mohammad, MS 00519-3213	58705	1323 Aida Mountain	37	160	Ms. Zita Aufderhar IV	2024-01-15 10:00:00	2024-01-15 10:00:00	\N	\N	t
38	1	6	Moenton	7134 Kitty Course\nMaritzafort, NY 47951-4133	12071 Kali Tunnel\nNorth Liamview, VA 91273	04166	99356 Presley Pine Suite 623	54	171	Arturo Douglas	2024-01-15 10:00:00	2024-01-15 10:00:00	\N	\N	t
39	2	9	East Brennan	38058 Hand Throughway\nPort Jalen, WV 59552-3627	9969 Corbin Prairie Suite 444\nPadbergshire, MI 72434-1654	30844-0216	5429 Rico Orchard	141	127	Sibyl Rogahn	2024-01-15 10:00:00	2024-01-15 10:00:00	\N	\N	t
40	4	1	Chesterfort	3609 Alexys Forks Suite 500\nNew Adolf, GA 50947	157 Kathryn Green Suite 475\nNew Salmaland, MS 98929-5842	70076-6434	554 Rae Ville	164	199	Millie Dickinson	2024-01-15 10:00:00	2024-01-15 10:00:00	\N	\N	t
41	3	7	South Letitia	3487 Upton Station\nOsbaldoland, MA 55989	5949 Johns Brooks\nZechariahchester, IN 32215	42126-9421	20208 Fredrick Knolls Apt. 875	90	108	Aliyah Hackett	2024-01-15 10:00:00	2024-01-15 10:00:00	\N	\N	t
42	3	7	North Simeonmouth	949 Wintheiser Drive Apt. 023\nJodiehaven, NC 61745-5591	444 Kessler Meadows\nPort Mary, MN 00079	77980	4748 Otto Harbor Suite 749	48	162	Ashtyn Hagenes	2024-01-15 10:00:00	2024-01-15 10:00:00	\N	\N	t
43	1	8	Port Gaymouth	16570 Reichert Summit\nSkilesbury, LA 31508	351 Sawayn Parkway\nHahnhaven, CT 37196-9744	90456-9749	1467 Hoppe Road	169	7	Fabiola Gottlieb	2024-01-15 10:00:00	2024-01-15 10:00:00	\N	\N	t
44	2	5	Morarbury	9890 Maximus Spur Suite 518\nHammesville, CT 04871	937 Will Union\nEast Tyraport, PA 93873-5827	82029-0569	50316 Joan Course Apt. 487	120	33	Mrs. Jana Mraz	2024-01-15 10:00:00	2024-01-15 10:00:00	\N	\N	t
45	5	2	Port Kennedimouth	23616 Willow Ways\nJasperfurt, VT 74977-0942	172 Irma View\nLake Ellenbury, IL 65195	60199	74923 Stamm Cape	28	140	Dr. Arely Morissette	2024-01-15 10:00:00	2024-01-15 10:00:00	\N	\N	t
46	5	4	East Lue	75917 Elisabeth Turnpike Apt. 307\nJedediahton, KS 04602-1016	509 Farrell Inlet Suite 703\nMorrisstad, DE 34427	30637-3578	672 Mohammad Drives Apt. 140	167	7	Prof. Ryder Little	2024-01-15 10:00:00	2024-01-15 10:00:00	\N	\N	t
47	4	10	West Cleoratown	274 Bechtelar Villages\nNew Anabel, NH 34514-0716	812 Oberbrunner Garden\nHellermouth, NJ 16605-9864	18059	544 Harris Ferry	47	46	Jacinthe Fritsch	2024-01-15 10:00:00	2024-01-15 10:00:00	\N	\N	t
48	2	10	Lake Karl	651 Nikolaus Squares\nKiehnville, MD 82568-6030	45097 Vladimir Spur\nPort Astrid, KS 90201	72487-0179	6776 Beier Isle	126	50	Emily Crist	2024-01-15 10:00:00	2024-01-15 10:00:00	\N	\N	t
49	3	4	Haleyside	8154 Laurie Centers Apt. 337\nVandervorttown, MN 42142-6680	79677 Cronin Turnpike Suite 573\nTremblaymouth, AR 67994	42729	96930 Chelsie Route Suite 201	112	56	Mary Pfeffer	2024-01-15 10:00:00	2024-01-15 10:00:00	\N	\N	t
50	1	1	North Carolanne	358 Sporer Walk\nEnricomouth, AR 55644-1126	2022 Sigurd Extension Suite 805\nPort Yadira, DE 26597	94400	8794 VonRueden Ramp Apt. 328	9	145	Sophia Lang MD	2024-01-15 10:00:00	2024-01-15 10:00:00	\N	\N	t
\.


--
-- Data for Name: client; Type: TABLE DATA; Schema: public; Owner: -
--

COPY public.client (id, name, description, username, password, token, token_created_at, created_at, updated_at, created_by, updated_by, is_active) FROM stdin;
1	Ashly Smitham	Impedit quo sit deserunt error necessitatibus nulla saepe. Ut quibusdam nihil recusandae esse. Eligendi non fugit omnis recusandae tempore id enim.	christelle.renner@yahoo.com	211be80fe286d122c356604ce3e9391f	1258292329586	2024-01-15 10:00:00	2024-01-10 19:29:32	2024-01-15 10:00:00	\N	\N	t
2	Alvena Dibbert	Totam et sed ratione amet et. Rerum adipisci nemo velit nihil. Aut praesentium perferendis hic autem.	dwisoky@yahoo.com	9e0370c5d6b33b9d5d3dd63a1d430f50	8139935859086	2024-01-15 10:00:00	2024-01-01 09:52:35	2024-01-15 10:00:00	\N	\N	t
3	Rylan Collier	Veritatis quae architecto rem ipsam rerum. Illo delectus sequi praesentium odio fugiat repudiandae. Eum magnam labore fuga fugiat rerum praesentium.	tcrooks@mcglynn.net	ad05aed75533efc7aececd550d506fe7	8509425578900	2024-01-15 10:00:00	2024-01-03 19:40:54	2024-01-15 10:00:00	\N	\N	t
4	Alysha Effertz	Ullam enim non fuga odit quia explicabo. Ut est rem ab sint alias voluptatum laboriosam quis. Nesciunt minus consectetur quos.	ssanford@hotmail.com	bb14f6e0c4645e7d2e0ba6edb58e98f3	2633134746995	2024-01-15 10:00:00	2023-12-28 04:42:15	2024-01-15 10:00:00	\N	\N	t
5	Lazaro Spinka	Qui illo excepturi dolores architecto omnis laboriosam dolor temporibus. Adipisci odit dolore repudiandae ea dolores dolorum. Molestiae vel quam alias deserunt.	bergstrom.sigurd@lind.com	b3eb36e7cc9007a61d83aa8d2f390d70	6228092678776	2024-01-15 10:00:00	2024-01-08 11:20:43	2024-01-15 10:00:00	\N	\N	t
6	Trever Schiller	Quaerat ab nesciunt inventore laboriosam. Architecto ut animi non minima non. Ut dolorem eum in ea eum.	vernice60@smith.info	fdb75ec4d295157f0704e19f26979517	2822928893926	2024-01-15 10:00:00	2023-12-25 01:24:48	2024-01-15 10:00:00	\N	\N	t
7	Dane Ondricka	Nam non corporis libero quisquam error voluptatem. Voluptatibus incidunt unde itaque facere facere veritatis. Ea itaque velit a veniam nostrum quasi repellendus.	garnett.klocko@stroman.info	39922cb75d18a4b98540c263ec4fe4a8	9457948544515	2024-01-15 10:00:00	2023-12-17 13:33:01	2024-01-15 10:00:00	\N	\N	t
8	Torrey Veum	Unde iure occaecati perspiciatis eum animi natus voluptatem. Non quae et nihil rerum et vel omnis. Nulla explicabo aliquam a est animi.	natalia40@beatty.com	005d9284e36efc7fafa4ea3d025847d7	0595502230524	2024-01-15 10:00:00	2023-12-23 08:00:55	2024-01-15 10:00:00	\N	\N	t
9	Naomie Von	Explicabo tempore eum voluptatem et odit. Accusantium aut dolorem illum commodi quibusdam voluptas rerum. Impedit quo aut atque.	zelma.altenwerth@rohan.com	9419773b852df4b2e8657020dfb20bce	1111279141659	2024-01-15 10:00:00	2024-01-07 17:54:02	2024-01-15 10:00:00	\N	\N	t
10	Rebekah Ullrich	Cupiditate incidunt nostrum culpa numquam praesentium voluptas provident. Aut omnis quo omnis error harum. Occaecati aut blanditiis provident sed adipisci consequatur.	naomie.armstrong@yahoo.com	7ce8e02d82e522a910e33852dfe64b32	9257077890640	2024-01-15 10:00:00	2023-12-24 17:52:01	2024-01-15 10:00:00	\N	\N	t
\.


--
-- Data for Name: client_label; Type: TABLE DATA; Schema: public; Owner: -
--

COPY public.client_label (client_id, label_id) FROM stdin;
\.


--
-- Data for Name: contact; Type: TABLE DATA; Schema: public; Owner: -
--

COPY public.contact (id, contact_type_id, client_id, value, created_at, updated_at, created_by, updated_by, is_active) FROM stdin;
1	1	1	+1.619.817.5189	2024-01-15 10:00:00	2024-01-15 10:00:00	\N	\N	t
2	2	1	angus02@rogahn.com	2024-01-15 10:00:00	2024-01-15 10:00:00	\N	\N	t
3	1	2	502.239.3060	2024-01-15 10:00:00	2024-01-15 10:00:00	\N	\N	t
4	2	2	zrice@gmail.com	2024-01-15 10:00:00	2024-01-15 10:00:00	\N	\N	t
5	1	3	(213) 982-7913	2024-01-15 10:00:00	2024-01-15 10:00:00	\N	\N	t
6	2	3	vwaelchi@gmail.com	2024-01-15 10:00:00	2024-01-15 10:00:00	\N	\N	t
7	1	4	(859) 816-4504	2024-01-15 10:00:00	2024-01-15 10:00:00	\N	\N	t
8	2	4	anderson.jarvis@mayert.net	2024-01-15 10:00:00	2024-01-15 10:00:00	\N	\N	t
9	1	5	712.815.8718	2024-01-15 10:00:00	2024-01-15 10:00:00	\N	\N	t
10	2	5	herta36@yahoo.com	2024-01-15 10:00:00	2024-01-15 10:00:00	\N	\N	t
11	1	6	+1-713-272-8204	2024-01-15 10:00:00	2024-01-15 10:00:00	\N	\N	t
12	2	6	wolf.margarette@stark.com	2024-01-15 10:00:00	2024-01-15 10:00:00	\N	\N	t
13	1	7	530-252-0416	2024-01-15 10:00:00	2024-01-15 10:00:00	\N	\N	t
14	2	7	ggibson@kuhic.com	2024-01-15 10:00:00	2024-01-15 10:00:00	\N	\N	t
15	1	8	831-280-1181	2024-01-15 10:00:00	2024-01-15 10:00:00	\N	\N	t
16	2	8	nicholaus.stroman@dietrich.info	2024-01-15 10:00:00	2024-01-15 10:00:00	\N	\N	t
17	1	9	+17576177247	2024-01-15 10:00:00	2024-01-15 10:00:00	\N	\N	t
18	2	9	parisian.lera@hotmail.com	2024-01-15 10:00:00	2024-01-15 10:00:00	\N	\N	t
19	1	10	531.299.9781	2024-01-15 10:00:00	2024-01-15 10:00:00	\N	\N	t
20	2	10	forest13@lueilwitz.com	2024-01-15 10:00:00	2024-01-15 10:00:00	\N	\N	t
\.


--
-- Data for Name: contact_type; Type: TABLE DATA; Schema: public; Owner: -
--

COPY public.contact_type (id, name, created_at, updated_at, created_by, updated_by, is_active) FROM stdin;
1	Phone	2018-06-16 11:56:28	2018-06-16 11:56:28	\N	\N	t
2	Mobile	2018-06-16 11:56:39	2018-06-16 11:56:39	\N	\N	t
3	Fax	2018-06-16 11:56:39	2018-06-16 11:56:39	\N	\N	t
4	Email	2018-06-16 11:56:39	2018-06-16 11:56:39	\N	\N	t
5	WWW	2018-06-16 11:56:28	2018-06-16 11:56:28	\N	\N	t
\.


--
-- Data for Name: country; Type: TABLE DATA; Schema: public; Owner: -
--

COPY public.country (id, name, created_at, updated_at, created_by, updated_by, is_active) FROM stdin;
1	Thailand	2024-01-15 10:00:00	2024-01-15 10:00:00	\N	\N	t
2	Serbia	2024-01-15 10:00:00	2024-01-15 10:00:00	\N	\N	t
3	Montserrat	2024-01-15 10:00:00	2024-01-15 10:00:00	\N	\N	t
4	Kazakhstan	2024-01-15 10:00:00	2024-01-15 10:00:00	\N	\N	t
5	Serbia	2024-01-15 10:00:00	2024-01-15 10:00:00	\N	\N	t
\.


--
-- Data for Name: doctrine_migration_versions; Type: TABLE DATA; Schema: public; Owner: -
--

COPY public.doctrine_migration_versions (version, executed_at, execution_time) FROM stdin;
DoctrineMigrations\\Version20180624121015	2024-01-15 10:00:00	0
DoctrineMigrations\\Version20180719203044	2024-01-15 10:00:00	0
DoctrineMigrations\\Version20180729170556	2024-01-15 10:00:00	0
DoctrineMigrations\\Version20210120111431	2024-01-15 10:00:00	0
\.


--
-- Data for Name: document; Type: TABLE DATA; Schema: public; Owner: -
--

COPY public.document (id, client_id, name, created_at, updated_at, created_by, updated_by, is_active) FROM stdin;
1	1	LightGreen	2024-01-15 10:00:00	2024-01-15 10:00:00	\N	\N	t
2	1	DeepPink	2024-01-15 10:00:00	2024-01-15 10:00:00	\N	\N	t
3	1	SlateGray	2024-01-15 10:00:00	2024-01-15 10:00:00	\N	\N	t
4	1	YellowGreen	2024-01-15 10:00:00	2024-01-15 10:00:00	\N	\N	t
5	1	PaleTurquoise	2024-01-15 10:00:00	2024-01-15 10:00:00	\N	\N	t
6	1	FloralWhite	2024-01-15 10:00:00	2024-01-15 10:00:00	\N	\N	t
7	1	DarkMagenta	2024-01-15 10:00:00	2024-01-15 10:00:00	\N	\N	t
8	1	PowderBlue	2024-01-15 10:00:00	2024-01-15 10:00:00	\N	\N	t
9	1	MintCream	2024-01-15 10:00:00	2024-01-15 10:00:00	\N	\N	t
10	2	MediumSeaGreen	2024-01-15 10:00:00	2024-01-15 10:00:00	\N	\N	t
11	2	Violet	2024-01-15 10:00:00	2024-01-15 10:00:00	\N	\N	t
12	2	Orchid	2024-01-15 10:00:00	2024-01-15 10:00:00	\N	\N	t
13	2	BurlyWood	2024-01-15 10:00:00	2024-01-15 10:00:00	\N	\N	t
14	2	IndianRed	2024-01-15 10:00:00	2024-01-15 10:00:00	\N	\N	t
15	2	PaleTurquoise	2024-01-15 10:00:00	2024-01-15 10:00:00	\N	\N	t
16	2	DarkGray	2024-01-15 10:00:00	2024-01-15 10:00:00	\N	\N	t
17	2	Yellow	2024-01-15 10:00:00	2024-01-15 10:00:00	\N	\N	t
18	2	MistyRose	2024-01-15 10:00:00	2024-01-15 10:00:00	\N	\N	t
19	3	MediumTurquoise	2024-01-15 10:00:00	2024-01-15 10:00:00	\N	\N	t
20	3	DarkRed	2024-01-15 10:00:00	2024-01-15 10:00:00	\N	\N	t
21	3	IndianRed	2024-01-15 10:00:00	2024-01-15 10:00:00	\N	\N	t
22	3	WhiteSmoke	2024-01-15 10:00:00	2024-01-15 10:00:00	\N	\N	t
23	3	SaddleBrown	2024-01-15 10:00:00	2024-01-15 10:00:00	\N	\N	t
24	3	Fuchsia	2024-01-15 10:00:00	2024-01-15 10:00:00	\N	\N	t
25	3	MediumSlateBlue	2024-01-15 10:00:00	2024-01-15 10:00:00	\N	\N	t
26	3	Navy	2024-01-15 10:00:00	2024-01-15 10:00:00	\N	\N	t
27	3	DarkKhaki	2024-01-15 10:00:00	2024-01-15 10:00:00	\N	\N	t
28	4	Green	2024-01-15 10:00:00	2024-01-15 10:00:00	\N	\N	t
29	4	DimGray	2024-01-15 10:00:00	2024-01-15 10:00:00	\N	\N	t
30	4	White	2024-01-15 10:00:00	2024-01-15 10:00:00	\N	\N	t
31	4	Orchid	2024-01-15 10:00:00	2024-01-15 10:00:00	\N	\N	t
32	4	PaleTurquoise	2024-01-15 10:00:00	2024-01-15 10:00:00	\N	\N	t
33	4	Maroon	2024-01-15 10:00:00	2024-01-15 10:00:00	\N	\N	t
34	4	SeaShell	2024-01-15 10:00:00	2024-01-15 10:00:00	\N	\N	t
35	4	MediumAquaMarine	2024-01-15 10:00:00	2024-01-15 10:00:00	\N	\N	t
36	4	GoldenRod	2024-01-15 10:00:00	2024-01-15 10:00:00	\N	\N	t
37	5	DarkTurquoise	2024-01-15 10:00:00	2024-01-15 10:00:00	\N	\N	t
38	5	Plum	2024-01-15 10:00:00	2024-01-15 10:00:00	\N	\N	t
39	5	Purple	2024-01-15 10:00:00	2024-01-15 10:00:00	\N	\N	t
40	5	White	2024-01-15 10:00:00	2024-01-15 10:00:00	\N	\N	t
41	5	Olive	2024-01-15 10:00:00	2024-01-15 10:00:00	\N	\N	t
42	5	Turquoise	2024-01-15 10:00:00	2024-01-15 10:00:00	\N	\N	t
43	5	DimGray	2024-01-15 10:00:00	2024-01-15 10:00:00	\N	\N	t
44	5	MediumAquaMarine	2024-01-15 10:00:00	2024-01-15 10:00:00	\N	\N	t
45	5	Salmon	2024-01-15 10:00:00	2024-01-15 10:00:00	\N	\N	t
46	6	OrangeRed	2024-01-15 10:00:00	2024-01-15 10:00:00	\N	\N	t
47	6	DarkBlue	2024-01-15 10:00:00	2024-01-15 10:00:00	\N	\N	t
48	6	Chocolate	2024-01-15 10:00:00	2024-01-15 10:00:00	\N	\N	t
49	6	Navy	2024-01-15 10:00:00	2024-01-15 10:00:00	\N	\N	t
50	6	LemonChiffon	2024-01-15 10:00:00	2024-01-15 10:00:00	\N	\N	t
51	6	DarkOrchid	2024-01-15 10:00:00	2024-01-15 10:00:00	\N	\N	t
52	6	MediumVioletRed	2024-01-15 10:00:00	2024-01-15 10:00:00	\N	\N	t
53	6	Plum	2024-01-15 10:00:00	2024-01-15 10:00:00	\N	\N	t
54	6	Moccasin	2024-01-15 10:00:00	2024-01-15 10:00:00	\N	\N	t
55	7	DarkCyan	2024-01-15 10:00:00	2024-01-15 10:00:00	\N	\N	t
56	7	DarkSeaGreen	2024-01-15 10:00:00	2024-01-15 10:00:00	\N	\N	t
57	7	PaleTurquoise	2024-01-15 10:00:00	2024-01-15 10:00:00	\N	\N	t
58	7	Magenta	2024-01-15 10:00:00	2024-01-15 10:00:00	\N	\N	t
59	7	LightGreen	2024-01-15 10:00:00	2024-01-15 10:00:00	\N	\N	t
60	7	PaleVioletRed	2024-01-15 10:00:00	2024-01-15 10:00:00	\N	\N	t
61	7	OldLace	2024-01-15 10:00:00	2024-01-15 10:00:00	\N	\N	t
62	7	Tomato	2024-01-15 10:00:00	2024-01-15 10:00:00	\N	\N	t
63	7	Linen	2024-01-15 10:00:00	2024-01-15 10:00:00	\N	\N	t
64	8	White	2024-01-15 10:00:00	2024-01-15 10:00:00	\N	\N	t
65	8	AliceBlue	2024-01-15 10:00:00	2024-01-15 10:00:00	\N	\N	t
66	8	GreenYellow	2024-01-15 10:00:00	2024-01-15 10:00:00	\N	\N	t
67	8	Linen	2024-01-15 10:00:00	2024-01-15 10:00:00	\N	\N	t
68	8	Cyan	2024-01-15 10:00:00	2024-01-15 10:00:00	\N	\N	t
69	8	LightSeaGreen	2024-01-15 10:00:00	2024-01-15 10:00:00	\N	\N	t
70	8	Orchid	2024-01-15 10:00:00	2024-01-15 10:00:00	\N	\N	t
71	8	Magenta	2024-01-15 10:00:00	2024-01-15 10:00:00	\N	\N	t
72	8	LightSalmon	2024-01-15 10:00:00	2024-01-15 10:00:00	\N	\N	t
73	9	ForestGreen	2024-01-15 10:00:00	2024-01-15 10:00:00	\N	\N	t
74	9	LightPink	2024-01-15 10:00:00	2024-01-15 10:00:00	\N	\N	t
75	9	MediumAquaMarine	2024-01-15 10:00:00	2024-01-15 10:00:00	\N	\N	t
76	9	RoyalBlue	2024-01-15 10:00:00	2024-01-15 10:00:00	\N	\N	t
77	9	LightGray	2024-01-15 10:00:00	2024-01-15 10:00:00	\N	\N	t
78	9	Teal	2024-01-15 10:00:00	2024-01-15 10:00:00	\N	\N	t
79	9	OrangeRed	2024-01-15 10:00:00	2024-01-15 10:00:00	\N	\N	t
80	9	OliveDrab	2024-01-15 10:00:00	2024-01-15 10:00:00	\N	\N	t
81	9	OrangeRed	2024-01-15 10:00:00	2024-01-15 10:00:00	\N	\N	t
82	10	Azure	2024-01-15 10:00:00	2024-01-15 10:00:00	\N	\N	t
83	10	Moccasin	2024-01-15 10:00:00	2024-01-15 10:00:00	\N	\N	t
84	10	LightBlue	2024-01-15 10:00:00	2024-01-15 10:00:00	\N	\N	t
85	10	Yellow	2024-01-15 10:00:00	2024-01-15 10:00:00	\N	\N	t
86	10	Aqua	2024-01-15 10:00:00	2024-01-15 10:00:00	\N	\N	t
87	10	Orange	2024-01-15 10:00:00	2024-01-15 10:00:00	\N	\N	t
88	10	MidnightBlue	2024-01-15 10:00:00	2024-01-15 10:00:00	\N	\N	t
89	10	Pink	2024-01-15 10:00:00	2024-01-15 10:00:00	\N	\N	t
90	10	GreenYellow	2024-01-15 10:00:00	2024-01-15 10:00:00	\N	\N	t
\.


--
-- Data for Name: document_file; Type: TABLE DATA; Schema: public; Owner: -
--

COPY public.document_file (document_id, file_id) FROM stdin;
1	7
2	6
3	12
4	13
5	18
6	18
7	1
8	19
9	8
10	5
11	12
12	13
13	9
14	17
15	1
16	18
17	1
18	14
19	1
20	17
21	6
22	6
23	7
24	16
25	9
26	2
27	20
28	16
29	3
30	19
31	11
32	18
33	20
34	17
35	13
36	7
37	9
38	8
39	17
40	1
41	4
42	18
43	19
44	5
45	2
46	2
47	17
48	15
49	9
50	17
51	19
52	7
53	4
54	5
55	13
56	11
57	16
58	18
59	19
60	13
61	7
62	20
63	17
64	2
65	16
66	20
67	17
68	19
69	11
70	18
71	1
72	5
73	5
74	1
75	9
76	14
77	10
78	7
79	18
80	7
81	16
82	11
83	14
84	14
85	13
86	10
87	10
88	6
89	5
90	14
\.


--
-- Data for Name: file; Type: TABLE DATA; Schema: public; Owner: -
--

COPY public.file (id, content_url, size, mime_type, original_name, created_at, updated_at, created_by, updated_by, is_active) FROM stdin;
1	testfile.txt	29140945298	plain/text	Rosamond Anderson	2024-01-15 10:00:00	2024-01-15 10:00:00	\N	\N	t
2	testfile.txt	16720956333	plain/text	Miss Janis Abernathy	2024-01-15 10:00:00	2024-01-15 10:00:00	\N	\N	t
3	testfile.txt	67620178592	plain/text	Vern Emmerich	2024-01-15 10:00:00	2024-01-15 10:00:00	\N	\N	t
4	testfile.txt	53552973988	plain/text	Alfonzo Hill	2024-01-15 10:00:00	2024-01-15 10:00:00	\N	\N	t
5	testfile.txt	122717773845	plain/text	Miss Abigayle Rohan PhD	2024-01-15 10:00:00	2024-01-15 10:00:00	\N	\N	t
6	testfile.txt	46808039747	plain/text	Prof. Newell Robel	2024-01-15 10:00:00	2024-01-15 10:00:00	\N	\N	t
7	testfile.txt	106531927105	plain/text	Alena Armstrong	2024-01-15 10:00:00	2024-01-15 10:00:00	\N	\N	t
8	testfile.txt	113110370539	plain/text	Kavon Larson	2024-01-15 10:00:00	2024-01-15 10:00:00	\N	\N	t
9	testfile.txt	15105666788	plain/text	Sydney Jacobson	2024-01-15 10:00:00	2024-01-15 10:00:00	\N	\N	t
10	testfile.txt	1773755170	plain/text	Austyn Kutch	2024-01-15 10:00:00	2024-01-15 10:00:00	\N	\N	t
11	testfile.txt	109620800278	plain/text	Prof. Sterling Swaniawski	2024-01-15 10:00:00	2024-01-15 10:00:00	\N	\N	t
12	testfile.txt	72604794875	plain/text	Ms. Trycia Casper V	2024-01-15 10:00:00	2024-01-15 10:00:00	\N	\N	t
13	testfile.txt	61178527202	plain/text	Prof. Yasmine Macejkovic PhD	2024-01-15 10:00:00	2024-01-15 10:00:00	\N	\N	t
14	testfile.txt	93169320134	plain/text	Mozell Considine	2024-01-15 10:00:00	2024-01-15 10:00:00	\N	\N	t
15	testfile.txt	117938743758	plain/text	Wiley Barton I	2024-01-15 10:00:00	2024-01-15 10:00:00	\N	\N	t
16	testfile.txt	87213955903	plain/text	Brandon Schamberger	2024-01-15 10:00:00	2024-01-15 10:00:00	\N	\N	t
17	testfile.txt	19381315615	plain/text	Hassie Kozey	2024-01-15 10:00:00	2024-01-15 10:00:00	\N	\N	t
18	testfile.txt	30741618494	plain/text	Freda Kohler	2024-01-15 10:00:00	2024-01-15 10:00:00	\N	\N	t
19	testfile.txt	899696812	plain/text	Werner Smitham Sr.	2024-01-15 10:00:00	2024-01-15 10:00:00	\N	\N	t
20	testfile.txt	24564014493	plain/text	Ms. Loren Jacobi	2024-01-15 10:00:00	2024-01-15 10:00:00	\N	\N	t
\.


--
-- Data for Name: group; Type: TABLE DATA; Schema: public; Owner: -
--

COPY public."group" (id, name, created_at, updated_at, created_by, updated_by, is_active) FROM stdin;
1	Demo	2024-01-15 10:00:00	2024-01-15 10:00:00	\N	\N	t
\.


--
-- Data for Name: group_role; Type: TABLE DATA; Schema: public; Owner: -
--

COPY public.group_role (group_id, role_id) FROM stdin;
1	1
1	2
1	3
1	4
1	5
1	6
1	7
1	8
1	9
1	10
1	11
1	12
1	13
1	14
1	15
1	16
1	17
1	18
1	19
1	20
1	21
1	22
1	23
1	24
1	25
1	26
1	27
1	28
1	29
1	30
1	31
1	32
1	33
1	34
1	35
1	36
1	37
1	38
1	39
1	40
1	41
1	42
1	43
1	44
1	45
1	46
1	47
1	48
1	49
1	50
1	51
1	52
1	53
1	54
1	55
1	56
1	57
1	58
1	59
1	60
1	61
1	62
1	63
1	64
1	65
1	66
1	67
1	68
1	69
1	70
1	71
1	72
1	73
1	74
1	75
1	76
1	77
1	78
1	79
1	80
1	81
1	82
1	83
1	84
1	85
1	86
1	87
1	88
1	89
1	90
1	91
\.


--
-- Data for Name: history; Type: TABLE DATA; Schema: public; Owner: -
--

COPY public.history (id, action, logged_at, object_id, object_class, version, data, username) FROM stdin;
1	create	2024-01-15 10:00:00	1	App\\Entity\\File	1705312800	a:6:{s:2:"id";s:1:"1";s:10:"contentUrl";s:12:"testfile.txt";s:4:"size";s:11:"29140945298";s:8:"mimeType";s:10:"plain/text";s:12:"originalName";s:17:"Rosamond Anderson";s:8:"isActive";s:3:"yes";}	Unknown
2	create	2024-01-15 10:00:00	2	App\\Entity\\File	1705312800	a:6:{s:2:"id";s:1:"2";s:10:"contentUrl";s:12:"testfile.txt";s:4:"size";s:11:"16720956333";s:8:"mimeType";s:10:"plain/text";s:12:"originalName";s:20:"Miss Janis Abernathy";s:8:"isActive";s:3:"yes";}	Unknown
3	create	2024-01-15 10:00:00	3	App\\Entity\\File	1705312800	a:6:{s:2:"id";s:1:"3";s:10:"contentUrl";s:12:"testfile.txt";s:4:"size";s:11:"67620178592";s:8:"mimeType";s:10:"plain/text";s:12:"originalName";s:13:"Vern Emmerich";s:8:"isActive";s:3:"yes";}	Unknown
4	create	2024-01-15 10:00:00	4	App\\Entity\\File	1705312800	a:6:{s:2:"id";s:1:"4";s:10:"contentUrl";s:12:"testfile.txt";s:4:"size";s:11:"53552973988";s:8:"mimeType";s:10:"plain/text";s:12:"originalName";s:12:"Alfonzo Hill";s:8:"isActive";s:3:"yes";}	Unknown
5	create	2024-01-15 10:00:00	5	App\\Entity\\File	1705312800	a:6:{s:2:"id";s:1:"5";s:10:"contentUrl";s:12:"testfile.txt";s:4:"size";s:12:"122717773845";s:8:"mimeType";s:10:"plain/text";s:12:"originalName";s:23:"Miss Abigayle Rohan PhD";s:8:"isActive";s:3:"yes";}	Unknown
6	create	2024-01-15 10:00:00	6	App\\Entity\\File	1705312800	a:6:{s:2:"id";s:1:"6";s:10:"contentUrl";s:12:"testfile.txt";s:4:"size";s:11:"46808039747";s:8:"mimeType";s:10:"plain/text";s:12:"originalName";s:18:"Prof. Newell Robel";s:8:"isActive";s:3:"yes";}	Unknown
7	create	2024-01-15 10:00:00	7	App\\Entity\\File	1705312800	a:6:{s:2:"id";s:1:"7";s:10:"contentUrl";s:12:"testfile.txt";s:4:"size";s:12:"106531927105";s:8:"mimeType";s:10:"plain/text";s:12:"originalName";s:15:"Alena Armstrong";s:8:"isActive";s:3:"yes";}	Unknown
8	create	2024-01-15 10:00:00	8	App\\Entity\\File	1705312800	a:6:{s:2:"id";s:1:"8";s:10:"contentUrl";s:12:"testfile.txt";s:4:"size";s:12:"113110370539";s:8:"mimeType";s:10:"plain/text";s:12:"originalName";s:12:"Kavon Larson";s:8:"isActive";s:3:"yes";}	Unknown
9	create	2024-01-15 10:00:00	9	App\\Entity\\File	1705312800	a:6:{s:2:"id";s:1:"9";s:10:"contentUrl";s:12:"testfile.txt";s:4:"size";s:11:"15105666788";s:8:"mimeType";s:10:"plain/text";s:12:"originalName";s:15:"Sydney Jacobson";s:8:"isActive";s:3:"yes";}	Unknown
10	create	2024-01-15 10:00:00	10	App\\Entity\\File	1705312800	a:6:{s:2:"id";s:2:"10";s:10:"contentUrl";s:12:"testfile.txt";s:4:"size";s:10:"1773755170";s:8:"mimeType";s:10:"plain/text";s:12:"originalName";s:12:"Austyn Kutch";s:8:"isActive";s:3:"yes";}	Unknown
11	create	2024-01-15 10:00:00	11	App\\Entity\\File	1705312800	a:6:{s:2:"id";s:2:"11";s:10:"contentUrl";s:12:"testfile.txt";s:4:"size";s:12:"109620800278";s:8:"mimeType";s:10:"plain/text";s:12:"originalName";s:25:"Prof. Sterling Swaniawski";s:8:"isActive";s:3:"yes";}	Unknown
12	create	2024-01-15 10:00:00	12	App\\Entity\\File	1705312800	a:6:{s:2:"id";s:2:"12";s:10:"contentUrl";s:12:"testfile.txt";s:4:"size";s:11:"72604794875";s:8:"mimeType";s:10:"plain/text";s:12:"originalName";s:19:"Ms. Trycia Casper V";s:8:"isActive";s:3:"yes";}	Unknown
13	create	2024-01-15 10:00:00	13	App\\Entity\\File	1705312800	a:6:{s:2:"id";s:2:"13";s:10:"contentUrl";s:12:"testfile.txt";s:4:"size";s:11:"61178527202";s:8:"mimeType";s:10:"plain/text";s:12:"originalName";s:28:"Prof. Yasmine Macejkovic PhD";s:8:"isActive";s:3:"yes";}	Unknown
14	create	2024-01-15 10:00:00	14	App\\Entity\\File	1705312800	a:6:{s:2:"id";s:2:"14";s:10:"contentUrl";s:12:"testfile.txt";s:4:"size";s:11:"93169320134";s:8:"mimeType";s:10:"plain/text";s:12:"originalName";s:16:"Mozell Considine";s:8:"isActive";s:3:"yes";}	Unknown
15	create	2024-01-15 10:00:00	15	App\\Entity\\File	1705312800	a:6:{s:2:"id";s:2:"15";s:10:"contentUrl";s:12:"testfile.txt";s:4:"size";s:12:"117938743758";s:8:"mimeType";s:10:"plain/text";s:12:"originalName";s:14:"Wiley Barton I";s:8:"isActive";s:3:"yes";}	Unknown
16	create	2024-01-15 10:00:00	16	App\\Entity\\File	1705312800	a:6:{s:2:"id";s:2:"16";s:10:"contentUrl";s:12:"testfile.txt";s:4:"size";s:11:"87213955903";s:8:"mimeType";s:10:"plain/text";s:12:"originalName";s:19:"Brandon Schamberger";s:8:"isActive";s:3:"yes";}	Unknown
17	create	2024-01-15 10:00:00	17	App\\Entity\\File	1705312800	a:6:{s:2:"id";s:2:"17";s:10:"contentUrl";s:12:"testfile.txt";s:4:"size";s:11:"19381315615";s:8:"mimeType";s:10:"plain/text";s:12:"originalName";s:12:"Hassie Kozey";s:8:"isActive";s:3:"yes";}	Unknown
18	create	2024-01-15 10:00:00	18	App\\Entity\\File	1705312800	a:6:{s:2:"id";s:2:"18";s:10:"contentUrl";s:12:"testfile.txt";s:4:"size";s:11:"30741618494";s:8:"mimeType";s:10:"plain/text";s:12:"originalName";s:12:"Freda Kohler";s:8:"isActive";s:3:"yes";}	Unknown
19	create	2024-01-15 10:00:00	19	App\\Entity\\File	1705312800	a:6:{s:2:"id";s:2:"19";s:10:"contentUrl";s:12:"testfile.txt";s:4:"size";s:9:"899696812";s:8:"mimeType";s:10:"plain/text";s:12:"originalName";s:18:"Werner Smitham Sr.";s:8:"isActive";s:3:"yes";}	Unknown
20	create	2024-01-15 10:00:00	20	App\\Entity\\File	1705312800	a:6:{s:2:"id";s:2:"20";s:10:"contentUrl";s:12:"testfile.txt";s:4:"size";s:11:"24564014493";s:8:"mimeType";s:10:"plain/text";s:12:"originalName";s:16:"Ms. Loren Jacobi";s:8:"isActive";s:3:"yes";}	Unknown
21	create	2024-01-15 10:00:00	1	App\\Entity\\Module	1705312800	a:3:{s:2:"id";s:1:"1";s:4:"name";s:7:"Address";s:8:"isActive";s:3:"yes";}	Unknown
22	create	2024-01-15 10:00:00	1	App\\Entity\\Role	1705312800	a:4:{s:2:"id";s:1:"1";s:4:"name";s:4:"List";s:4:"role";s:17:"ROLE_ADDRESS_LIST";s:8:"isActive";s:3:"yes";}	Unknown
23	create	2024-01-15 10:00:00	2	App\\Entity\\Role	1705312800	a:4:{s:2:"id";s:1:"2";s:4:"name";s:6:"Create";s:4:"role";s:19:"ROLE_ADDRESS_CREATE";s:8:"isActive";s:3:"yes";}	Unknown
24	create	2024-01-15 10:00:00	3	App\\Entity\\Role	1705312800	a:4:{s:2:"id";s:1:"3";s:4:"name";s:4:"Show";s:4:"role";s:17:"ROLE_ADDRESS_SHOW";s:8:"isActive";s:3:"yes";}	Unknown
25	create	2024-01-15 10:00:00	4	App\\Entity\\Role	1705312800	a:4:{s:2:"id";s:1:"4";s:4:"name";s:6:"Update";s:4:"role";s:19:"ROLE_ADDRESS_UPDATE";s:8:"isActive";s:3:"yes";}	Unknown
26	create	2024-01-15 10:00:00	5	App\\Entity\\Role	1705312800	a:4:{s:2:"id";s:1:"5";s:4:"name";s:6:"Delete";s:4:"role";s:19:"ROLE_ADDRESS_DELETE";s:8:"isActive";s:3:"yes";}	Unknown
27	create	2024-01-15 10:00:00	2	App\\Entity\\Module	1705312800	a:3:{s:2:"id";s:1:"2";s:4:"name";s:6:"Client";s:8:"isActive";s:3:"yes";}	Unknown
28	create	2024-01-15 10:00:00	6	App\\Entity\\Role	1705312800	a:4:{s:2:"id";s:1:"6";s:4:"name";s:4:"List";s:4:"role";s:16:"ROLE_CLIENT_LIST";s:8:"isActive";s:3:"yes";}	Unknown
29	create	2024-01-15 10:00:00	7	App\\Entity\\Role	1705312800	a:4:{s:2:"id";s:1:"7";s:4:"name";s:6:"Create";s:4:"role";s:18:"ROLE_CLIENT_CREATE";s:8:"isActive";s:3:"yes";}	Unknown
30	create	2024-01-15 10:00:00	8	App\\Entity\\Role	1705312800	a:4:{s:2:"id";s:1:"8";s:4:"name";s:4:"Show";s:4:"role";s:16:"ROLE_CLIENT_SHOW";s:8:"isActive";s:3:"yes";}	Unknown
31	create	2024-01-15 10:00:00	9	App\\Entity\\Role	1705312800	a:4:{s:2:"id";s:1:"9";s:4:"name";s:6:"Update";s:4:"role";s:18:"ROLE_CLIENT_UPDATE";s:8:"isActive";s:3:"yes";}	Unknown
32	create	2024-01-15 10:00:00	10	App\\Entity\\Role	1705312800	a:4:{s:2:"id";s:2:"10";s:4:"name";s:6:"Delete";s:4:"role";s:18:"ROLE_CLIENT_DELETE";s:8:"isActive";s:3:"yes";}	Unknown
33	create	2024-01-15 10:00:00	3	App\\Entity\\Module	1705312800	a:3:{s:2:"id";s:1:"3";s:4:"name";s:7:"Contact";s:8:"isActive";s:3:"yes";}	Unknown
34	create	2024-01-15 10:00:00	11	App\\Entity\\Role	1705312800	a:4:{s:2:"id";s:2:"11";s:4:"name";s:4:"List";s:4:"role";s:17:"ROLE_CONTACT_LIST";s:8:"isActive";s:3:"yes";}	Unknown
35	create	2024-01-15 10:00:00	12	App\\Entity\\Role	1705312800	a:4:{s:2:"id";s:2:"12";s:4:"name";s:6:"Create";s:4:"role";s:19:"ROLE_CONTACT_CREATE";s:8:"isActive";s:3:"yes";}	Unknown
36	create	2024-01-15 10:00:00	13	App\\Entity\\Role	1705312800	a:4:{s:2:"id";s:2:"13";s:4:"name";s:4:"Show";s:4:"role";s:17:"ROLE_CONTACT_SHOW";s:8:"isActive";s:3:"yes";}	Unknown
37	create	2024-01-15 10:00:00	14	App\\Entity\\Role	1705312800	a:4:{s:2:"id";s:2:"14";s:4:"name";s:6:"Update";s:4:"role";s:19:"ROLE_CONTACT_UPDATE";s:8:"isActive";s:3:"yes";}	Unknown
38	create	2024-01-15 10:00:00	15	App\\Entity\\Role	1705312800	a:4:{s:2:"id";s:2:"15";s:4:"name";s:6:"Delete";s:4:"role";s:19:"ROLE_CONTACT_DELETE";s:8:"isActive";s:3:"yes";}	Unknown
39	create	2024-01-15 10:00:00	4	App\\Entity\\Module	1705312800	a:3:{s:2:"id";s:1:"4";s:4:"name";s:12:"Contact type";s:8:"isActive";s:3:"yes";}	Unknown
40	create	2024-01-15 10:00:00	16	App\\Entity\\Role	1705312800	a:4:{s:2:"id";s:2:"16";s:4:"name";s:4:"List";s:4:"role";s:22:"ROLE_CONTACT_TYPE_LIST";s:8:"isActive";s:3:"yes";}	Unknown
41	create	2024-01-15 10:00:00	17	App\\Entity\\Role	1705312800	a:4:{s:2:"id";s:2:"17";s:4:"name";s:6:"Create";s:4:"role";s:24:"ROLE_CONTACT_TYPE_CREATE";s:8:"isActive";s:3:"yes";}	Unknown
42	create	2024-01-15 10:00:00	18	App\\Entity\\Role	1705312800	a:4:{s:2:"id";s:2:"18";s:4:"name";s:4:"Show";s:4:"role";s:22:"ROLE_CONTACT_TYPE_SHOW";s:8:"isActive";s:3:"yes";}	Unknown
43	create	2024-01-15 10:00:00	19	App\\Entity\\Role	1705312800	a:4:{s:2:"id";s:2:"19";s:4:"name";s:6:"Update";s:4:"role";s:24:"ROLE_CONTACT_TYPE_UPDATE";s:8:"isActive";s:3:"yes";}	Unknown
44	create	2024-01-15 10:00:00	20	App\\Entity\\Role	1705312800	a:4:{s:2:"id";s:2:"20";s:4:"name";s:6:"Delete";s:4:"role";s:24:"ROLE_CONTACT_TYPE_DELETE";s:8:"isActive";s:3:"yes";}	Unknown
45	create	2024-01-15 10:00:00	5	App\\Entity\\Module	1705312800	a:3:{s:2:"id";s:1:"5";s:4:"name";s:7:"Country";s:8:"isActive";s:3:"yes";}	Unknown
46	create	2024-01-15 10:00:00	21	App\\Entity\\Role	1705312800	a:4:{s:2:"id";s:2:"21";s:4:"name";s:4:"List";s:4:"role";s:17:"ROLE_COUNTRY_LIST";s:8:"isActive";s:3:"yes";}	Unknown
47	create	2024-01-15 10:00:00	22	App\\Entity\\Role	1705312800	a:4:{s:2:"id";s:2:"22";s:4:"name";s:6:"Create";s:4:"role";s:19:"ROLE_COUNTRY_CREATE";s:8:"isActive";s:3:"yes";}	Unknown
48	create	2024-01-15 10:00:00	23	App\\Entity\\Role	1705312800	a:4:{s:2:"id";s:2:"23";s:4:"name";s:4:"Show";s:4:"role";s:17:"ROLE_COUNTRY_SHOW";s:8:"isActive";s:3:"yes";}	Unknown
49	create	2024-01-15 10:00:00	24	App\\Entity\\Role	1705312800	a:4:{s:2:"id";s:2:"24";s:4:"name";s:6:"Update";s:4:"role";s:19:"ROLE_COUNTRY_UPDATE";s:8:"isActive";s:3:"yes";}	Unknown
50	create	2024-01-15 10:00:00	25	App\\Entity\\Role	1705312800	a:4:{s:2:"id";s:2:"25";s:4:"name";s:6:"Delete";s:4:"role";s:19:"ROLE_COUNTRY_DELETE";s:8:"isActive";s:3:"yes";}	Unknown
51	create	2024-01-15 10:00:00	6	App\\Entity\\Module	1705312800	a:3:{s:2:"id";s:1:"6";s:4:"name";s:8:"Document";s:8:"isActive";s:3:"yes";}	Unknown
52	create	2024-01-15 10:00:00	26	App\\Entity\\Role	1705312800	a:4:{s:2:"id";s:2:"26";s:4:"name";s:4:"List";s:4:"role";s:18:"ROLE_DOCUMENT_LIST";s:8:"isActive";s:3:"yes";}	Unknown
53	create	2024-01-15 10:00:00	27	App\\Entity\\Role	1705312800	a:4:{s:2:"id";s:2:"27";s:4:"name";s:6:"Create";s:4:"role";s:20:"ROLE_DOCUMENT_CREATE";s:8:"isActive";s:3:"yes";}	Unknown
54	create	2024-01-15 10:00:00	28	App\\Entity\\Role	1705312800	a:4:{s:2:"id";s:2:"28";s:4:"name";s:4:"Show";s:4:"role";s:18:"ROLE_DOCUMENT_SHOW";s:8:"isActive";s:3:"yes";}	Unknown
55	create	2024-01-15 10:00:00	29	App\\Entity\\Role	1705312800	a:4:{s:2:"id";s:2:"29";s:4:"name";s:6:"Update";s:4:"role";s:20:"ROLE_DOCUMENT_UPDATE";s:8:"isActive";s:3:"yes";}	Unknown
56	create	2024-01-15 10:00:00	30	App\\Entity\\Role	1705312800	a:4:{s:2:"id";s:2:"30";s:4:"name";s:6:"Delete";s:4:"role";s:20:"ROLE_DOCUMENT_DELETE";s:8:"isActive";s:3:"yes";}	Unknown
57	create	2024-01-15 10:00:00	7	App\\Entity\\Module	1705312800	a:3:{s:2:"id";s:1:"7";s:4:"name";s:5:"Label";s:8:"isActive";s:3:"yes";}	Unknown
58	create	2024-01-15 10:00:00	31	App\\Entity\\Role	1705312800	a:4:{s:2:"id";s:2:"31";s:4:"name";s:4:"List";s:4:"role";s:15:"ROLE_LABEL_LIST";s:8:"isActive";s:3:"yes";}	Unknown
59	create	2024-01-15 10:00:00	32	App\\Entity\\Role	1705312800	a:4:{s:2:"id";s:2:"32";s:4:"name";s:6:"Create";s:4:"role";s:17:"ROLE_LABEL_CREATE";s:8:"isActive";s:3:"yes";}	Unknown
60	create	2024-01-15 10:00:00	33	App\\Entity\\Role	1705312800	a:4:{s:2:"id";s:2:"33";s:4:"name";s:4:"Show";s:4:"role";s:15:"ROLE_LABEL_SHOW";s:8:"isActive";s:3:"yes";}	Unknown
61	create	2024-01-15 10:00:00	34	App\\Entity\\Role	1705312800	a:4:{s:2:"id";s:2:"34";s:4:"name";s:6:"Update";s:4:"role";s:17:"ROLE_LABEL_UPDATE";s:8:"isActive";s:3:"yes";}	Unknown
62	create	2024-01-15 10:00:00	35	App\\Entity\\Role	1705312800	a:4:{s:2:"id";s:2:"35";s:4:"name";s:6:"Delete";s:4:"role";s:17:"ROLE_LABEL_DELETE";s:8:"isActive";s:3:"yes";}	Unknown
63	create	2024-01-15 10:00:00	8	App\\Entity\\Module	1705312800	a:3:{s:2:"id";s:1:"8";s:4:"name";s:4:"File";s:8:"isActive";s:3:"yes";}	Unknown
64	create	2024-01-15 10:00:00	36	App\\Entity\\Role	1705312800	a:4:{s:2:"id";s:2:"36";s:4:"name";s:4:"List";s:4:"role";s:14:"ROLE_FILE_LIST";s:8:"isActive";s:3:"yes";}	Unknown
65	create	2024-01-15 10:00:00	37	App\\Entity\\Role	1705312800	a:4:{s:2:"id";s:2:"37";s:4:"name";s:6:"Create";s:4:"role";s:16:"ROLE_FILE_CREATE";s:8:"isActive";s:3:"yes";}	Unknown
66	create	2024-01-15 10:00:00	38	App\\Entity\\Role	1705312800	a:4:{s:2:"id";s:2:"38";s:4:"name";s:4:"Show";s:4:"role";s:14:"ROLE_FILE_SHOW";s:8:"isActive";s:3:"yes";}	Unknown
67	create	2024-01-15 10:00:00	39	App\\Entity\\Role	1705312800	a:4:{s:2:"id";s:2:"39";s:4:"name";s:6:"Update";s:4:"role";s:16:"ROLE_FILE_UPDATE";s:8:"isActive";s:3:"yes";}	Unknown
68	create	2024-01-15 10:00:00	40	App\\Entity\\Role	1705312800	a:4:{s:2:"id";s:2:"40";s:4:"name";s:6:"Delete";s:4:"role";s:16:"ROLE_FILE_DELETE";s:8:"isActive";s:3:"yes";}	Unknown
69	create	2024-01-15 10:00:00	41	App\\Entity\\Role	1705312800	a:4:{s:2:"id";s:2:"41";s:4:"name";s:8:"Download";s:4:"role";s:18:"ROLE_FILE_DOWNLOAD";s:8:"isActive";s:3:"yes";}	Unknown
70	create	2024-01-15 10:00:00	9	App\\Entity\\Module	1705312800	a:3:{s:2:"id";s:1:"9";s:4:"name";s:5:"Group";s:8:"isActive";s:3:"yes";}	Unknown
71	create	2024-01-15 10:00:00	42	App\\Entity\\Role	1705312800	a:4:{s:2:"id";s:2:"42";s:4:"name";s:4:"List";s:4:"role";s:15:"ROLE_GROUP_LIST";s:8:"isActive";s:3:"yes";}	Unknown
72	create	2024-01-15 10:00:00	43	App\\Entity\\Role	1705312800	a:4:{s:2:"id";s:2:"43";s:4:"name";s:6:"Create";s:4:"role";s:17:"ROLE_GROUP_CREATE";s:8:"isActive";s:3:"yes";}	Unknown
73	create	2024-01-15 10:00:00	44	App\\Entity\\Role	1705312800	a:4:{s:2:"id";s:2:"44";s:4:"name";s:4:"Show";s:4:"role";s:15:"ROLE_GROUP_SHOW";s:8:"isActive";s:3:"yes";}	Unknown
74	create	2024-01-15 10:00:00	45	App\\Entity\\Role	1705312800	a:4:{s:2:"id";s:2:"45";s:4:"name";s:6:"Update";s:4:"role";s:17:"ROLE_GROUP_UPDATE";s:8:"isActive";s:3:"yes";}	Unknown
75	create	2024-01-15 10:00:00	46	App\\Entity\\Role	1705312800	a:4:{s:2:"id";s:2:"46";s:4:"name";s:6:"Delete";s:4:"role";s:17:"ROLE_GROUP_DELETE";s:8:"isActive";s:3:"yes";}	Unknown
76	create	2024-01-15 10:00:00	10	App\\Entity\\Module	1705312800	a:3:{s:2:"id";s:2:"10";s:4:"name";s:7:"History";s:8:"isActive";s:3:"yes";}	Unknown
77	create	2024-01-15 10:00:00	47	App\\Entity\\Role	1705312800	a:4:{s:2:"id";s:2:"47";s:4:"name";s:4:"List";s:4:"role";s:17:"ROLE_HISTORY_LIST";s:8:"isActive";s:3:"yes";}	Unknown
78	create	2024-01-15 10:00:00	11	App\\Entity\\Module	1705312800	a:3:{s:2:"id";s:2:"11";s:4:"name";s:6:"Module";s:8:"isActive";s:3:"yes";}	Unknown
79	create	2024-01-15 10:00:00	48	App\\Entity\\Role	1705312800	a:4:{s:2:"id";s:2:"48";s:4:"name";s:4:"List";s:4:"role";s:16:"ROLE_MODULE_LIST";s:8:"isActive";s:3:"yes";}	Unknown
80	create	2024-01-15 10:00:00	49	App\\Entity\\Role	1705312800	a:4:{s:2:"id";s:2:"49";s:4:"name";s:6:"Create";s:4:"role";s:18:"ROLE_MODULE_CREATE";s:8:"isActive";s:3:"yes";}	Unknown
81	create	2024-01-15 10:00:00	50	App\\Entity\\Role	1705312800	a:4:{s:2:"id";s:2:"50";s:4:"name";s:4:"Show";s:4:"role";s:16:"ROLE_MODULE_SHOW";s:8:"isActive";s:3:"yes";}	Unknown
82	create	2024-01-15 10:00:00	51	App\\Entity\\Role	1705312800	a:4:{s:2:"id";s:2:"51";s:4:"name";s:6:"Update";s:4:"role";s:18:"ROLE_MODULE_UPDATE";s:8:"isActive";s:3:"yes";}	Unknown
83	create	2024-01-15 10:00:00	52	App\\Entity\\Role	1705312800	a:4:{s:2:"id";s:2:"52";s:4:"name";s:6:"Delete";s:4:"role";s:18:"ROLE_MODULE_DELETE";s:8:"isActive";s:3:"yes";}	Unknown
84	create	2024-01-15 10:00:00	12	App\\Entity\\Module	1705312800	a:3:{s:2:"id";s:2:"12";s:4:"name";s:7:"Project";s:8:"isActive";s:3:"yes";}	Unknown
85	create	2024-01-15 10:00:00	53	App\\Entity\\Role	1705312800	a:4:{s:2:"id";s:2:"53";s:4:"name";s:4:"List";s:4:"role";s:17:"ROLE_PROJECT_LIST";s:8:"isActive";s:3:"yes";}	Unknown
86	create	2024-01-15 10:00:00	54	App\\Entity\\Role	1705312800	a:4:{s:2:"id";s:2:"54";s:4:"name";s:6:"Create";s:4:"role";s:19:"ROLE_PROJECT_CREATE";s:8:"isActive";s:3:"yes";}	Unknown
87	create	2024-01-15 10:00:00	55	App\\Entity\\Role	1705312800	a:4:{s:2:"id";s:2:"55";s:4:"name";s:4:"Show";s:4:"role";s:17:"ROLE_PROJECT_SHOW";s:8:"isActive";s:3:"yes";}	Unknown
88	create	2024-01-15 10:00:00	56	App\\Entity\\Role	1705312800	a:4:{s:2:"id";s:2:"56";s:4:"name";s:6:"Update";s:4:"role";s:19:"ROLE_PROJECT_UPDATE";s:8:"isActive";s:3:"yes";}	Unknown
89	create	2024-01-15 10:00:00	57	App\\Entity\\Role	1705312800	a:4:{s:2:"id";s:2:"57";s:4:"name";s:6:"Delete";s:4:"role";s:19:"ROLE_PROJECT_DELETE";s:8:"isActive";s:3:"yes";}	Unknown
90	create	2024-01-15 10:00:00	13	App\\Entity\\Module	1705312800	a:3:{s:2:"id";s:2:"13";s:4:"name";s:14:"Project status";s:8:"isActive";s:3:"yes";}	Unknown
91	create	2024-01-15 10:00:00	58	App\\Entity\\Role	1705312800	a:4:{s:2:"id";s:2:"58";s:4:"name";s:4:"List";s:4:"role";s:24:"ROLE_PROJECT_STATUS_LIST";s:8:"isActive";s:3:"yes";}	Unknown
92	create	2024-01-15 10:00:00	59	App\\Entity\\Role	1705312800	a:4:{s:2:"id";s:2:"59";s:4:"name";s:6:"Create";s:4:"role";s:26:"ROLE_PROJECT_STATUS_CREATE";s:8:"isActive";s:3:"yes";}	Unknown
93	create	2024-01-15 10:00:00	60	App\\Entity\\Role	1705312800	a:4:{s:2:"id";s:2:"60";s:4:"name";s:4:"Show";s:4:"role";s:24:"ROLE_PROJECT_STATUS_SHOW";s:8:"isActive";s:3:"yes";}	Unknown
94	create	2024-01-15 10:00:00	61	App\\Entity\\Role	1705312800	a:4:{s:2:"id";s:2:"61";s:4:"name";s:6:"Update";s:4:"role";s:26:"ROLE_PROJECT_STATUS_UPDATE";s:8:"isActive";s:3:"yes";}	Unknown
95	create	2024-01-15 10:00:00	62	App\\Entity\\Role	1705312800	a:4:{s:2:"id";s:2:"62";s:4:"name";s:6:"Delete";s:4:"role";s:26:"ROLE_PROJECT_STATUS_DELETE";s:8:"isActive";s:3:"yes";}	Unknown
96	create	2024-01-15 10:00:00	14	App\\Entity\\Module	1705312800	a:3:{s:2:"id";s:2:"14";s:4:"name";s:12:"Project type";s:8:"isActive";s:3:"yes";}	Unknown
97	create	2024-01-15 10:00:00	63	App\\Entity\\Role	1705312800	a:4:{s:2:"id";s:2:"63";s:4:"name";s:4:"List";s:4:"role";s:22:"ROLE_PROJECT_TYPE_LIST";s:8:"isActive";s:3:"yes";}	Unknown
98	create	2024-01-15 10:00:00	64	App\\Entity\\Role	1705312800	a:4:{s:2:"id";s:2:"64";s:4:"name";s:6:"Create";s:4:"role";s:24:"ROLE_PROJECT_TYPE_CREATE";s:8:"isActive";s:3:"yes";}	Unknown
99	create	2024-01-15 10:00:00	65	App\\Entity\\Role	1705312800	a:4:{s:2:"id";s:2:"65";s:4:"name";s:4:"Show";s:4:"role";s:22:"ROLE_PROJECT_TYPE_SHOW";s:8:"isActive";s:3:"yes";}	Unknown
100	create	2024-01-15 10:00:00	66	App\\Entity\\Role	1705312800	a:4:{s:2:"id";s:2:"66";s:4:"name";s:6:"Update";s:4:"role";s:24:"ROLE_PROJECT_TYPE_UPDATE";s:8:"isActive";s:3:"yes";}	Unknown
101	create	2024-01-15 10:00:00	67	App\\Entity\\Role	1705312800	a:4:{s:2:"id";s:2:"67";s:4:"name";s:6:"Delete";s:4:"role";s:24:"ROLE_PROJECT_TYPE_DELETE";s:8:"isActive";s:3:"yes";}	Unknown
102	create	2024-01-15 10:00:00	15	App\\Entity\\Module	1705312800	a:3:{s:2:"id";s:2:"15";s:4:"name";s:4:"Role";s:8:"isActive";s:3:"yes";}	Unknown
103	create	2024-01-15 10:00:00	68	App\\Entity\\Role	1705312800	a:4:{s:2:"id";s:2:"68";s:4:"name";s:4:"List";s:4:"role";s:14:"ROLE_ROLE_LIST";s:8:"isActive";s:3:"yes";}	Unknown
104	create	2024-01-15 10:00:00	69	App\\Entity\\Role	1705312800	a:4:{s:2:"id";s:2:"69";s:4:"name";s:6:"Create";s:4:"role";s:16:"ROLE_ROLE_CREATE";s:8:"isActive";s:3:"yes";}	Unknown
105	create	2024-01-15 10:00:00	70	App\\Entity\\Role	1705312800	a:4:{s:2:"id";s:2:"70";s:4:"name";s:4:"Show";s:4:"role";s:14:"ROLE_ROLE_SHOW";s:8:"isActive";s:3:"yes";}	Unknown
106	create	2024-01-15 10:00:00	71	App\\Entity\\Role	1705312800	a:4:{s:2:"id";s:2:"71";s:4:"name";s:6:"Update";s:4:"role";s:16:"ROLE_ROLE_UPDATE";s:8:"isActive";s:3:"yes";}	Unknown
107	create	2024-01-15 10:00:00	72	App\\Entity\\Role	1705312800	a:4:{s:2:"id";s:2:"72";s:4:"name";s:6:"Delete";s:4:"role";s:16:"ROLE_ROLE_DELETE";s:8:"isActive";s:3:"yes";}	Unknown
108	create	2024-01-15 10:00:00	16	App\\Entity\\Module	1705312800	a:3:{s:2:"id";s:2:"16";s:4:"name";s:4:"Task";s:8:"isActive";s:3:"yes";}	Unknown
109	create	2024-01-15 10:00:00	73	App\\Entity\\Role	1705312800	a:4:{s:2:"id";s:2:"73";s:4:"name";s:4:"List";s:4:"role";s:14:"ROLE_TASK_LIST";s:8:"isActive";s:3:"yes";}	Unknown
110	create	2024-01-15 10:00:00	74	App\\Entity\\Role	1705312800	a:4:{s:2:"id";s:2:"74";s:4:"name";s:6:"Create";s:4:"role";s:16:"ROLE_TASK_CREATE";s:8:"isActive";s:3:"yes";}	Unknown
111	create	2024-01-15 10:00:00	75	App\\Entity\\Role	1705312800	a:4:{s:2:"id";s:2:"75";s:4:"name";s:4:"Show";s:4:"role";s:14:"ROLE_TASK_SHOW";s:8:"isActive";s:3:"yes";}	Unknown
112	create	2024-01-15 10:00:00	76	App\\Entity\\Role	1705312800	a:4:{s:2:"id";s:2:"76";s:4:"name";s:6:"Update";s:4:"role";s:16:"ROLE_TASK_UPDATE";s:8:"isActive";s:3:"yes";}	Unknown
113	create	2024-01-15 10:00:00	77	App\\Entity\\Role	1705312800	a:4:{s:2:"id";s:2:"77";s:4:"name";s:6:"Delete";s:4:"role";s:16:"ROLE_TASK_DELETE";s:8:"isActive";s:3:"yes";}	Unknown
114	create	2024-01-15 10:00:00	78	App\\Entity\\Role	1705312800	a:4:{s:2:"id";s:2:"78";s:4:"name";s:8:"Deadline";s:4:"role";s:18:"ROLE_TASK_DEADLINE";s:8:"isActive";s:3:"yes";}	Unknown
115	create	2024-01-15 10:00:00	17	App\\Entity\\Module	1705312800	a:3:{s:2:"id";s:2:"17";s:4:"name";s:11:"Task status";s:8:"isActive";s:3:"yes";}	Unknown
116	create	2024-01-15 10:00:00	79	App\\Entity\\Role	1705312800	a:4:{s:2:"id";s:2:"79";s:4:"name";s:4:"List";s:4:"role";s:21:"ROLE_TASK_STATUS_LIST";s:8:"isActive";s:3:"yes";}	Unknown
117	create	2024-01-15 10:00:00	80	App\\Entity\\Role	1705312800	a:4:{s:2:"id";s:2:"80";s:4:"name";s:6:"Create";s:4:"role";s:23:"ROLE_TASK_STATUS_CREATE";s:8:"isActive";s:3:"yes";}	Unknown
118	create	2024-01-15 10:00:00	81	App\\Entity\\Role	1705312800	a:4:{s:2:"id";s:2:"81";s:4:"name";s:4:"Show";s:4:"role";s:21:"ROLE_TASK_STATUS_SHOW";s:8:"isActive";s:3:"yes";}	Unknown
119	create	2024-01-15 10:00:00	82	App\\Entity\\Role	1705312800	a:4:{s:2:"id";s:2:"82";s:4:"name";s:6:"Update";s:4:"role";s:23:"ROLE_TASK_STATUS_UPDATE";s:8:"isActive";s:3:"yes";}	Unknown
120	create	2024-01-15 10:00:00	83	App\\Entity\\Role	1705312800	a:4:{s:2:"id";s:2:"83";s:4:"name";s:6:"Delete";s:4:"role";s:23:"ROLE_TASK_STATUS_DELETE";s:8:"isActive";s:3:"yes";}	Unknown
121	create	2024-01-15 10:00:00	18	App\\Entity\\Module	1705312800	a:3:{s:2:"id";s:2:"18";s:4:"name";s:4:"User";s:8:"isActive";s:3:"yes";}	Unknown
122	create	2024-01-15 10:00:00	84	App\\Entity\\Role	1705312800	a:4:{s:2:"id";s:2:"84";s:4:"name";s:4:"List";s:4:"role";s:14:"ROLE_USER_LIST";s:8:"isActive";s:3:"yes";}	Unknown
123	create	2024-01-15 10:00:00	85	App\\Entity\\Role	1705312800	a:4:{s:2:"id";s:2:"85";s:4:"name";s:6:"Create";s:4:"role";s:16:"ROLE_USER_CREATE";s:8:"isActive";s:3:"yes";}	Unknown
124	create	2024-01-15 10:00:00	86	App\\Entity\\Role	1705312800	a:4:{s:2:"id";s:2:"86";s:4:"name";s:4:"Show";s:4:"role";s:14:"ROLE_USER_SHOW";s:8:"isActive";s:3:"yes";}	Unknown
125	create	2024-01-15 10:00:00	87	App\\Entity\\Role	1705312800	a:4:{s:2:"id";s:2:"87";s:4:"name";s:6:"Update";s:4:"role";s:16:"ROLE_USER_UPDATE";s:8:"isActive";s:3:"yes";}	Unknown
126	create	2024-01-15 10:00:00	88	App\\Entity\\Role	1705312800	a:4:{s:2:"id";s:2:"88";s:4:"name";s:6:"Delete";s:4:"role";s:16:"ROLE_USER_DELETE";s:8:"isActive";s:3:"yes";}	Unknown
127	create	2024-01-15 10:00:00	89	App\\Entity\\Role	1705312800	a:4:{s:2:"id";s:2:"89";s:4:"name";s:9:"Dashboard";s:4:"role";s:19:"ROLE_USER_DASHBOARD";s:8:"isActive";s:3:"yes";}	Unknown
128	create	2024-01-15 10:00:00	19	App\\Entity\\Module	1705312800	a:3:{s:2:"id";s:2:"19";s:4:"name";s:5:"Other";s:8:"isActive";s:3:"yes";}	Unknown
129	create	2024-01-15 10:00:00	90	App\\Entity\\Role	1705312800	a:4:{s:2:"id";s:2:"90";s:4:"name";s:6:"Search";s:4:"role";s:17:"ROLE_OTHER_SEARCH";s:8:"isActive";s:3:"yes";}	Unknown
130	create	2024-01-15 10:00:00	91	App\\Entity\\Role	1705312800	a:4:{s:2:"id";s:2:"91";s:4:"name";s:8:"Calendar";s:4:"role";s:19:"ROLE_OTHER_CALENDAR";s:8:"isActive";s:3:"yes";}	Unknown
131	create	2024-01-15 10:00:00	1	App\\Entity\\Country	1705312800	a:3:{s:2:"id";s:1:"1";s:4:"name";s:8:"Thailand";s:8:"isActive";s:3:"yes";}	Unknown
132	create	2024-01-15 10:00:00	2	App\\Entity\\Country	1705312800	a:3:{s:2:"id";s:1:"2";s:4:"name";s:6:"Serbia";s:8:"isActive";s:3:"yes";}	Unknown
133	create	2024-01-15 10:00:00	3	App\\Entity\\Country	1705312800	a:3:{s:2:"id";s:1:"3";s:4:"name";s:10:"Montserrat";s:8:"isActive";s:3:"yes";}	Unknown
134	create	2024-01-15 10:00:00	4	App\\Entity\\Country	1705312800	a:3:{s:2:"id";s:1:"4";s:4:"name";s:10:"Kazakhstan";s:8:"isActive";s:3:"yes";}	Unknown
135	create	2024-01-15 10:00:00	5	App\\Entity\\Country	1705312800	a:3:{s:2:"id";s:1:"5";s:4:"name";s:6:"Serbia";s:8:"isActive";s:3:"yes";}	Unknown
136	create	2024-01-15 10:00:00	1	App\\Entity\\User	1705312800	a:5:{s:2:"id";s:1:"1";s:4:"name";s:13:"Roxanne Doyle";s:5:"email";s:4:"demo";s:8:"isActive";s:3:"yes";s:6:"groups";s:12:"Demo (ID: 1)";}	Unknown
137	create	2024-01-15 10:00:00	1	App\\Entity\\Group	1705312800	a:4:{s:2:"id";s:1:"1";s:4:"name";s:4:"Demo";s:8:"isActive";s:3:"yes";s:5:"roles";s:1475:"List (ID: 1), Create (ID: 2), Show (ID: 3), Update (ID: 4), Delete (ID: 5), List (ID: 6), Create (ID: 7), Show (ID: 8), Update (ID: 9), Delete (ID: 10), List (ID: 11), Create (ID: 12), Show (ID: 13), Update (ID: 14), Delete (ID: 15), List (ID: 16), Create (ID: 17), Show (ID: 18), Update (ID: 19), Delete (ID: 20), List (ID: 21), Create (ID: 22), Show (ID: 23), Update (ID: 24), Delete (ID: 25), List (ID: 26), Create (ID: 27), Show (ID: 28), Update (ID: 29), Delete (ID: 30), List (ID: 31), Create (ID: 32), Show (ID: 33), Update (ID: 34), Delete (ID: 35), List (ID: 36), Create (ID: 37), Show (ID: 38), Update (ID: 39), Delete (ID: 40), Download (ID: 41), List (ID: 42), Create (ID: 43), Show (ID: 44), Update (ID: 45), Delete (ID: 46), List (ID: 47), List (ID: 48), Create (ID: 49), Show (ID: 50), Update (ID: 51), Delete (ID: 52), List (ID: 53), Create (ID: 54), Show (ID: 55), Update (ID: 56), Delete (ID: 57), List (ID: 58), Create (ID: 59), Show (ID: 60), Update (ID: 61), Delete (ID: 62), List (ID: 63), Create (ID: 64), Show (ID: 65), Update (ID: 66), Delete (ID: 67), List (ID: 68), Create (ID: 69), Show (ID: 70), Update (ID: 71), Delete (ID: 72), List (ID: 73), Create (ID: 74), Show (ID: 75), Update (ID: 76), Delete (ID: 77), Deadline (ID: 78), List (ID: 79), Create (ID: 80), Show (ID: 81), Update (ID: 82), Delete (ID: 83), List (ID: 84), Create (ID: 85), Show (ID: 86), Update (ID: 87), Delete (ID: 88), Dashboard (ID: 89), Search (ID: 90), Calendar (ID: 91)";}	Unknown
138	create	2024-01-15 10:00:00	1	App\\Entity\\Client	1705312800	a:5:{s:2:"id";s:1:"1";s:4:"name";s:13:"Ashly Smitham";s:11:"description";s:147:"Impedit quo sit deserunt error necessitatibus nulla saepe. Ut quibusdam nihil recusandae esse. Eligendi non fugit omnis recusandae tempore id enim.";s:14:"tokenCreatedAt";s:19:"15-01-2024 10:00:00";s:8:"isActive";s:3:"yes";}	Unknown
139	create	2024-01-15 10:00:00	1	App\\Entity\\Contact	1705312800	a:3:{s:2:"id";s:1:"1";s:5:"value";s:15:"+1.619.817.5189";s:8:"isActive";s:3:"yes";}	Unknown
140	create	2024-01-15 10:00:00	2	App\\Entity\\Contact	1705312800	a:3:{s:2:"id";s:1:"2";s:5:"value";s:18:"angus02@rogahn.com";s:8:"isActive";s:3:"yes";}	Unknown
141	create	2024-01-15 10:00:00	1	App\\Entity\\Project	1705312800	a:3:{s:2:"id";s:1:"1";s:4:"name";s:13:"Kamille Lemke";s:8:"isActive";s:3:"yes";}	Unknown
142	create	2024-01-15 10:00:00	2	App\\Entity\\Project	1705312800	a:3:{s:2:"id";s:1:"2";s:4:"name";s:14:"Dulce Metz DDS";s:8:"isActive";s:3:"yes";}	Unknown
143	create	2024-01-15 10:00:00	3	App\\Entity\\Project	1705312800	a:3:{s:2:"id";s:1:"3";s:4:"name";s:14:"Pat Lebsack MD";s:8:"isActive";s:3:"yes";}	Unknown
144	create	2024-01-15 10:00:00	1	App\\Entity\\Task	1705312800	a:6:{s:2:"id";s:1:"1";s:4:"name";s:25:"Prof. Malachi Schaden Jr.";s:8:"deadline";s:10:"24-01-2024";s:13:"timeEstimated";s:4:"1560";s:9:"timeSpent";s:4:"1560";s:8:"isActive";s:3:"yes";}	Unknown
145	create	2024-01-15 10:00:00	2	App\\Entity\\Task	1705312800	a:6:{s:2:"id";s:1:"2";s:4:"name";s:12:"Talia Renner";s:8:"deadline";s:10:"10-01-2024";s:13:"timeEstimated";s:4:"1440";s:9:"timeSpent";s:4:"1320";s:8:"isActive";s:3:"yes";}	Unknown
146	create	2024-01-15 10:00:00	3	App\\Entity\\Task	1705312800	a:6:{s:2:"id";s:1:"3";s:4:"name";s:16:"Camren Langworth";s:8:"deadline";s:10:"28-01-2024";s:13:"timeEstimated";s:4:"1440";s:9:"timeSpent";s:4:"1800";s:8:"isActive";s:3:"yes";}	Unknown
147	create	2024-01-15 10:00:00	4	App\\Entity\\Task	1705312800	a:6:{s:2:"id";s:1:"4";s:4:"name";s:16:"Maudie Terry PhD";s:8:"deadline";s:10:"09-01-2024";s:13:"timeEstimated";s:4:"1800";s:9:"timeSpent";s:4:"1200";s:8:"isActive";s:3:"yes";}	Unknown
148	create	2024-01-15 10:00:00	5	App\\Entity\\Task	1705312800	a:6:{s:2:"id";s:1:"5";s:4:"name";s:18:"Bartholome Wiegand";s:8:"deadline";s:10:"30-01-2024";s:13:"timeEstimated";s:4:"1440";s:9:"timeSpent";s:4:"1620";s:8:"isActive";s:3:"yes";}	Unknown
149	create	2024-01-15 10:00:00	6	App\\Entity\\Task	1705312800	a:6:{s:2:"id";s:1:"6";s:4:"name";s:17:"Dr. Jordon Raynor";s:8:"deadline";s:10:"07-01-2024";s:13:"timeEstimated";s:4:"1080";s:9:"timeSpent";s:4:"1380";s:8:"isActive";s:3:"yes";}	Unknown
150	create	2024-01-15 10:00:00	7	App\\Entity\\Task	1705312800	a:6:{s:2:"id";s:1:"7";s:4:"name";s:19:"Dr. Myron Hyatt DVM";s:8:"deadline";s:10:"29-01-2024";s:13:"timeEstimated";s:4:"1200";s:9:"timeSpent";s:4:"1440";s:8:"isActive";s:3:"yes";}	Unknown
151	create	2024-01-15 10:00:00	8	App\\Entity\\Task	1705312800	a:6:{s:2:"id";s:1:"8";s:4:"name";s:14:"Ms. Tanya Beer";s:8:"deadline";s:10:"11-02-2024";s:13:"timeEstimated";s:4:"1680";s:9:"timeSpent";s:4:"1680";s:8:"isActive";s:3:"yes";}	Unknown
152	create	2024-01-15 10:00:00	9	App\\Entity\\Task	1705312800	a:6:{s:2:"id";s:1:"9";s:4:"name";s:17:"Ms. Karianne Metz";s:8:"deadline";s:10:"26-01-2024";s:13:"timeEstimated";s:4:"1260";s:9:"timeSpent";s:3:"960";s:8:"isActive";s:3:"yes";}	Unknown
153	create	2024-01-15 10:00:00	1	App\\Entity\\Document	1705312800	a:4:{s:2:"id";s:1:"1";s:4:"name";s:10:"LightGreen";s:8:"isActive";s:3:"yes";s:5:"files";s:23:"Alena Armstrong (ID: 7)";}	Unknown
154	create	2024-01-15 10:00:00	2	App\\Entity\\Document	1705312800	a:4:{s:2:"id";s:1:"2";s:4:"name";s:8:"DeepPink";s:8:"isActive";s:3:"yes";s:5:"files";s:26:"Prof. Newell Robel (ID: 6)";}	Unknown
155	create	2024-01-15 10:00:00	3	App\\Entity\\Document	1705312800	a:4:{s:2:"id";s:1:"3";s:4:"name";s:9:"SlateGray";s:8:"isActive";s:3:"yes";s:5:"files";s:28:"Ms. Trycia Casper V (ID: 12)";}	Unknown
156	create	2024-01-15 10:00:00	4	App\\Entity\\Document	1705312800	a:4:{s:2:"id";s:1:"4";s:4:"name";s:11:"YellowGreen";s:8:"isActive";s:3:"yes";s:5:"files";s:37:"Prof. Yasmine Macejkovic PhD (ID: 13)";}	Unknown
157	create	2024-01-15 10:00:00	5	App\\Entity\\Document	1705312800	a:4:{s:2:"id";s:1:"5";s:4:"name";s:13:"PaleTurquoise";s:8:"isActive";s:3:"yes";s:5:"files";s:21:"Freda Kohler (ID: 18)";}	Unknown
158	create	2024-01-15 10:00:00	6	App\\Entity\\Document	1705312800	a:4:{s:2:"id";s:1:"6";s:4:"name";s:11:"FloralWhite";s:8:"isActive";s:3:"yes";s:5:"files";s:21:"Freda Kohler (ID: 18)";}	Unknown
159	create	2024-01-15 10:00:00	7	App\\Entity\\Document	1705312800	a:4:{s:2:"id";s:1:"7";s:4:"name";s:11:"DarkMagenta";s:8:"isActive";s:3:"yes";s:5:"files";s:25:"Rosamond Anderson (ID: 1)";}	Unknown
160	create	2024-01-15 10:00:00	8	App\\Entity\\Document	1705312800	a:4:{s:2:"id";s:1:"8";s:4:"name";s:10:"PowderBlue";s:8:"isActive";s:3:"yes";s:5:"files";s:27:"Werner Smitham Sr. (ID: 19)";}	Unknown
161	create	2024-01-15 10:00:00	9	App\\Entity\\Document	1705312800	a:4:{s:2:"id";s:1:"9";s:4:"name";s:9:"MintCream";s:8:"isActive";s:3:"yes";s:5:"files";s:20:"Kavon Larson (ID: 8)";}	Unknown
162	create	2024-01-15 10:00:00	2	App\\Entity\\Client	1705312800	a:5:{s:2:"id";s:1:"2";s:4:"name";s:14:"Alvena Dibbert";s:11:"description";s:101:"Totam et sed ratione amet et. Rerum adipisci nemo velit nihil. Aut praesentium perferendis hic autem.";s:14:"tokenCreatedAt";s:19:"15-01-2024 10:00:00";s:8:"isActive";s:3:"yes";}	Unknown
163	create	2024-01-15 10:00:00	3	App\\Entity\\Contact	1705312800	a:3:{s:2:"id";s:1:"3";s:5:"value";s:12:"502.239.3060";s:8:"isActive";s:3:"yes";}	Unknown
164	create	2024-01-15 10:00:00	4	App\\Entity\\Contact	1705312800	a:3:{s:2:"id";s:1:"4";s:5:"value";s:15:"zrice@gmail.com";s:8:"isActive";s:3:"yes";}	Unknown
165	create	2024-01-15 10:00:00	4	App\\Entity\\Project	1705312800	a:3:{s:2:"id";s:1:"4";s:4:"name";s:14:"Cyril Medhurst";s:8:"isActive";s:3:"yes";}	Unknown
166	create	2024-01-15 10:00:00	5	App\\Entity\\Project	1705312800	a:3:{s:2:"id";s:1:"5";s:4:"name";s:19:"Weston Pfannerstill";s:8:"isActive";s:3:"yes";}	Unknown
167	create	2024-01-15 10:00:00	6	App\\Entity\\Project	1705312800	a:3:{s:2:"id";s:1:"6";s:4:"name";s:22:"Dr. Odessa Thompson IV";s:8:"isActive";s:3:"yes";}	Unknown
168	create	2024-01-15 10:00:00	10	App\\Entity\\Task	1705312800	a:6:{s:2:"id";s:2:"10";s:4:"name";s:13:"Eddie Kreiger";s:8:"deadline";s:10:"25-01-2024";s:13:"timeEstimated";s:4:"1080";s:9:"timeSpent";s:4:"1560";s:8:"isActive";s:3:"yes";}	Unknown
169	create	2024-01-15 10:00:00	11	App\\Entity\\Task	1705312800	a:6:{s:2:"id";s:2:"11";s:4:"name";s:16:"Brenda Jaskolski";s:8:"deadline";s:10:"25-12-2023";s:13:"timeEstimated";s:4:"1440";s:9:"timeSpent";s:4:"1740";s:8:"isActive";s:3:"yes";}	Unknown
170	create	2024-01-15 10:00:00	12	App\\Entity\\Task	1705312800	a:6:{s:2:"id";s:2:"12";s:4:"name";s:11:"Kasey Upton";s:8:"deadline";s:10:"10-02-2024";s:13:"timeEstimated";s:4:"1080";s:9:"timeSpent";s:4:"1560";s:8:"isActive";s:3:"yes";}	Unknown
171	create	2024-01-15 10:00:00	13	App\\Entity\\Task	1705312800	a:6:{s:2:"id";s:2:"13";s:4:"name";s:16:"Thalia Halvorson";s:8:"deadline";s:10:"18-12-2023";s:13:"timeEstimated";s:4:"1260";s:9:"timeSpent";s:4:"1800";s:8:"isActive";s:3:"yes";}	Unknown
172	create	2024-01-15 10:00:00	14	App\\Entity\\Task	1705312800	a:6:{s:2:"id";s:2:"14";s:4:"name";s:11:"Josue Purdy";s:8:"deadline";s:10:"23-01-2024";s:13:"timeEstimated";s:4:"1500";s:9:"timeSpent";s:4:"1440";s:8:"isActive";s:3:"yes";}	Unknown
173	create	2024-01-15 10:00:00	15	App\\Entity\\Task	1705312800	a:6:{s:2:"id";s:2:"15";s:4:"name";s:13:"Gilda Howe II";s:8:"deadline";s:10:"31-01-2024";s:13:"timeEstimated";s:3:"900";s:9:"timeSpent";s:4:"1140";s:8:"isActive";s:3:"yes";}	Unknown
174	create	2024-01-15 10:00:00	16	App\\Entity\\Task	1705312800	a:6:{s:2:"id";s:2:"16";s:4:"name";s:15:"Lenore Parisian";s:8:"deadline";s:10:"24-12-2023";s:13:"timeEstimated";s:4:"1620";s:9:"timeSpent";s:3:"900";s:8:"isActive";s:3:"yes";}	Unknown
175	create	2024-01-15 10:00:00	17	App\\Entity\\Task	1705312800	a:6:{s:2:"id";s:2:"17";s:4:"name";s:14:"Constance Hand";s:8:"deadline";s:10:"20-01-2024";s:13:"timeEstimated";s:4:"1140";s:9:"timeSpent";s:4:"1800";s:8:"isActive";s:3:"yes";}	Unknown
176	create	2024-01-15 10:00:00	18	App\\Entity\\Task	1705312800	a:6:{s:2:"id";s:2:"18";s:4:"name";s:14:"Wyman Connelly";s:8:"deadline";s:10:"04-01-2024";s:13:"timeEstimated";s:4:"1800";s:9:"timeSpent";s:4:"1560";s:8:"isActive";s:3:"yes";}	Unknown
177	create	2024-01-15 10:00:00	10	App\\Entity\\Document	1705312800	a:4:{s:2:"id";s:2:"10";s:4:"name";s:14:"MediumSeaGreen";s:8:"isActive";s:3:"yes";s:5:"files";s:31:"Miss Abigayle Rohan PhD (ID: 5)";}	Unknown
178	create	2024-01-15 10:00:00	11	App\\Entity\\Document	1705312800	a:4:{s:2:"id";s:2:"11";s:4:"name";s:6:"Violet";s:8:"isActive";s:3:"yes";s:5:"files";s:28:"Ms. Trycia Casper V (ID: 12)";}	Unknown
179	create	2024-01-15 10:00:00	12	App\\Entity\\Document	1705312800	a:4:{s:2:"id";s:2:"12";s:4:"name";s:6:"Orchid";s:8:"isActive";s:3:"yes";s:5:"files";s:37:"Prof. Yasmine Macejkovic PhD (ID: 13)";}	Unknown
180	create	2024-01-15 10:00:00	13	App\\Entity\\Document	1705312800	a:4:{s:2:"id";s:2:"13";s:4:"name";s:9:"BurlyWood";s:8:"isActive";s:3:"yes";s:5:"files";s:23:"Sydney Jacobson (ID: 9)";}	Unknown
181	create	2024-01-15 10:00:00	14	App\\Entity\\Document	1705312800	a:4:{s:2:"id";s:2:"14";s:4:"name";s:9:"IndianRed";s:8:"isActive";s:3:"yes";s:5:"files";s:21:"Hassie Kozey (ID: 17)";}	Unknown
182	create	2024-01-15 10:00:00	15	App\\Entity\\Document	1705312800	a:4:{s:2:"id";s:2:"15";s:4:"name";s:13:"PaleTurquoise";s:8:"isActive";s:3:"yes";s:5:"files";s:25:"Rosamond Anderson (ID: 1)";}	Unknown
183	create	2024-01-15 10:00:00	16	App\\Entity\\Document	1705312800	a:4:{s:2:"id";s:2:"16";s:4:"name";s:8:"DarkGray";s:8:"isActive";s:3:"yes";s:5:"files";s:21:"Freda Kohler (ID: 18)";}	Unknown
184	create	2024-01-15 10:00:00	17	App\\Entity\\Document	1705312800	a:4:{s:2:"id";s:2:"17";s:4:"name";s:6:"Yellow";s:8:"isActive";s:3:"yes";s:5:"files";s:25:"Rosamond Anderson (ID: 1)";}	Unknown
185	create	2024-01-15 10:00:00	18	App\\Entity\\Document	1705312800	a:4:{s:2:"id";s:2:"18";s:4:"name";s:9:"MistyRose";s:8:"isActive";s:3:"yes";s:5:"files";s:25:"Mozell Considine (ID: 14)";}	Unknown
186	create	2024-01-15 10:00:00	3	App\\Entity\\Client	1705312800	a:5:{s:2:"id";s:1:"3";s:4:"name";s:13:"Rylan Collier";s:11:"description";s:148:"Veritatis quae architecto rem ipsam rerum. Illo delectus sequi praesentium odio fugiat repudiandae. Eum magnam labore fuga fugiat rerum praesentium.";s:14:"tokenCreatedAt";s:19:"15-01-2024 10:00:00";s:8:"isActive";s:3:"yes";}	Unknown
187	create	2024-01-15 10:00:00	5	App\\Entity\\Contact	1705312800	a:3:{s:2:"id";s:1:"5";s:5:"value";s:14:"(213) 982-7913";s:8:"isActive";s:3:"yes";}	Unknown
188	create	2024-01-15 10:00:00	6	App\\Entity\\Contact	1705312800	a:3:{s:2:"id";s:1:"6";s:5:"value";s:18:"vwaelchi@gmail.com";s:8:"isActive";s:3:"yes";}	Unknown
189	create	2024-01-15 10:00:00	7	App\\Entity\\Project	1705312800	a:3:{s:2:"id";s:1:"7";s:4:"name";s:22:"Prof. Jerome Gibson IV";s:8:"isActive";s:3:"yes";}	Unknown
190	create	2024-01-15 10:00:00	8	App\\Entity\\Project	1705312800	a:3:{s:2:"id";s:1:"8";s:4:"name";s:16:"Dannie Bechtelar";s:8:"isActive";s:3:"yes";}	Unknown
191	create	2024-01-15 10:00:00	9	App\\Entity\\Project	1705312800	a:3:{s:2:"id";s:1:"9";s:4:"name";s:19:"Prof. Jaeden Zemlak";s:8:"isActive";s:3:"yes";}	Unknown
192	create	2024-01-15 10:00:00	19	App\\Entity\\Task	1705312800	a:6:{s:2:"id";s:2:"19";s:4:"name";s:16:"Mitchel Schinner";s:8:"deadline";s:10:"06-02-2024";s:13:"timeEstimated";s:4:"1440";s:9:"timeSpent";s:3:"960";s:8:"isActive";s:3:"yes";}	Unknown
193	create	2024-01-15 10:00:00	20	App\\Entity\\Task	1705312800	a:6:{s:2:"id";s:2:"20";s:4:"name";s:21:"Dr. Braxton Ebert III";s:8:"deadline";s:10:"03-01-2024";s:13:"timeEstimated";s:4:"1200";s:9:"timeSpent";s:4:"1080";s:8:"isActive";s:3:"yes";}	Unknown
194	create	2024-01-15 10:00:00	21	App\\Entity\\Task	1705312800	a:6:{s:2:"id";s:2:"21";s:4:"name";s:14:"Porter Kreiger";s:8:"deadline";s:10:"26-12-2023";s:13:"timeEstimated";s:4:"1200";s:9:"timeSpent";s:4:"1380";s:8:"isActive";s:3:"yes";}	Unknown
195	create	2024-01-15 10:00:00	22	App\\Entity\\Task	1705312800	a:6:{s:2:"id";s:2:"22";s:4:"name";s:20:"Rudolph Baumbach Jr.";s:8:"deadline";s:10:"05-02-2024";s:13:"timeEstimated";s:4:"1620";s:9:"timeSpent";s:4:"1080";s:8:"isActive";s:3:"yes";}	Unknown
196	create	2024-01-15 10:00:00	23	App\\Entity\\Task	1705312800	a:6:{s:2:"id";s:2:"23";s:4:"name";s:17:"Ms. Aniyah Torphy";s:8:"deadline";s:10:"22-01-2024";s:13:"timeEstimated";s:4:"1560";s:9:"timeSpent";s:4:"1740";s:8:"isActive";s:3:"yes";}	Unknown
197	create	2024-01-15 10:00:00	24	App\\Entity\\Task	1705312800	a:6:{s:2:"id";s:2:"24";s:4:"name";s:18:"Eriberto Zulauf II";s:8:"deadline";s:10:"28-01-2024";s:13:"timeEstimated";s:4:"1080";s:9:"timeSpent";s:4:"1800";s:8:"isActive";s:3:"yes";}	Unknown
198	create	2024-01-15 10:00:00	25	App\\Entity\\Task	1705312800	a:6:{s:2:"id";s:2:"25";s:4:"name";s:18:"Mrs. Viola Haag II";s:8:"deadline";s:10:"19-01-2024";s:13:"timeEstimated";s:4:"1380";s:9:"timeSpent";s:4:"1080";s:8:"isActive";s:3:"yes";}	Unknown
199	create	2024-01-15 10:00:00	26	App\\Entity\\Task	1705312800	a:6:{s:2:"id";s:2:"26";s:4:"name";s:19:"Mrs. Kiana Kassulke";s:8:"deadline";s:10:"24-01-2024";s:13:"timeEstimated";s:4:"1020";s:9:"timeSpent";s:4:"1560";s:8:"isActive";s:3:"yes";}	Unknown
200	create	2024-01-15 10:00:00	27	App\\Entity\\Task	1705312800	a:6:{s:2:"id";s:2:"27";s:4:"name";s:12:"Jerrod Upton";s:8:"deadline";s:10:"02-01-2024";s:13:"timeEstimated";s:4:"1200";s:9:"timeSpent";s:4:"1320";s:8:"isActive";s:3:"yes";}	Unknown
201	create	2024-01-15 10:00:00	19	App\\Entity\\Document	1705312800	a:4:{s:2:"id";s:2:"19";s:4:"name";s:15:"MediumTurquoise";s:8:"isActive";s:3:"yes";s:5:"files";s:25:"Rosamond Anderson (ID: 1)";}	Unknown
202	create	2024-01-15 10:00:00	20	App\\Entity\\Document	1705312800	a:4:{s:2:"id";s:2:"20";s:4:"name";s:7:"DarkRed";s:8:"isActive";s:3:"yes";s:5:"files";s:21:"Hassie Kozey (ID: 17)";}	Unknown
203	create	2024-01-15 10:00:00	21	App\\Entity\\Document	1705312800	a:4:{s:2:"id";s:2:"21";s:4:"name";s:9:"IndianRed";s:8:"isActive";s:3:"yes";s:5:"files";s:26:"Prof. Newell Robel (ID: 6)";}	Unknown
204	create	2024-01-15 10:00:00	22	App\\Entity\\Document	1705312800	a:4:{s:2:"id";s:2:"22";s:4:"name";s:10:"WhiteSmoke";s:8:"isActive";s:3:"yes";s:5:"files";s:26:"Prof. Newell Robel (ID: 6)";}	Unknown
205	create	2024-01-15 10:00:00	23	App\\Entity\\Document	1705312800	a:4:{s:2:"id";s:2:"23";s:4:"name";s:11:"SaddleBrown";s:8:"isActive";s:3:"yes";s:5:"files";s:23:"Alena Armstrong (ID: 7)";}	Unknown
206	create	2024-01-15 10:00:00	24	App\\Entity\\Document	1705312800	a:4:{s:2:"id";s:2:"24";s:4:"name";s:7:"Fuchsia";s:8:"isActive";s:3:"yes";s:5:"files";s:28:"Brandon Schamberger (ID: 16)";}	Unknown
207	create	2024-01-15 10:00:00	25	App\\Entity\\Document	1705312800	a:4:{s:2:"id";s:2:"25";s:4:"name";s:15:"MediumSlateBlue";s:8:"isActive";s:3:"yes";s:5:"files";s:23:"Sydney Jacobson (ID: 9)";}	Unknown
208	create	2024-01-15 10:00:00	26	App\\Entity\\Document	1705312800	a:4:{s:2:"id";s:2:"26";s:4:"name";s:4:"Navy";s:8:"isActive";s:3:"yes";s:5:"files";s:28:"Miss Janis Abernathy (ID: 2)";}	Unknown
209	create	2024-01-15 10:00:00	27	App\\Entity\\Document	1705312800	a:4:{s:2:"id";s:2:"27";s:4:"name";s:9:"DarkKhaki";s:8:"isActive";s:3:"yes";s:5:"files";s:25:"Ms. Loren Jacobi (ID: 20)";}	Unknown
210	create	2024-01-15 10:00:00	4	App\\Entity\\Client	1705312800	a:5:{s:2:"id";s:1:"4";s:4:"name";s:14:"Alysha Effertz";s:11:"description";s:126:"Ullam enim non fuga odit quia explicabo. Ut est rem ab sint alias voluptatum laboriosam quis. Nesciunt minus consectetur quos.";s:14:"tokenCreatedAt";s:19:"15-01-2024 10:00:00";s:8:"isActive";s:3:"yes";}	Unknown
211	create	2024-01-15 10:00:00	7	App\\Entity\\Contact	1705312800	a:3:{s:2:"id";s:1:"7";s:5:"value";s:14:"(859) 816-4504";s:8:"isActive";s:3:"yes";}	Unknown
212	create	2024-01-15 10:00:00	8	App\\Entity\\Contact	1705312800	a:3:{s:2:"id";s:1:"8";s:5:"value";s:26:"anderson.jarvis@mayert.net";s:8:"isActive";s:3:"yes";}	Unknown
213	create	2024-01-15 10:00:00	10	App\\Entity\\Project	1705312800	a:3:{s:2:"id";s:2:"10";s:4:"name";s:14:"Kassandra Rice";s:8:"isActive";s:3:"yes";}	Unknown
214	create	2024-01-15 10:00:00	11	App\\Entity\\Project	1705312800	a:3:{s:2:"id";s:2:"11";s:4:"name";s:15:"Hertha Koch Sr.";s:8:"isActive";s:3:"yes";}	Unknown
215	create	2024-01-15 10:00:00	12	App\\Entity\\Project	1705312800	a:3:{s:2:"id";s:2:"12";s:4:"name";s:14:"Kenneth Kuphal";s:8:"isActive";s:3:"yes";}	Unknown
216	create	2024-01-15 10:00:00	28	App\\Entity\\Task	1705312800	a:6:{s:2:"id";s:2:"28";s:4:"name";s:16:"Novella Schuster";s:8:"deadline";s:10:"05-01-2024";s:13:"timeEstimated";s:4:"1080";s:9:"timeSpent";s:4:"1200";s:8:"isActive";s:3:"yes";}	Unknown
217	create	2024-01-15 10:00:00	29	App\\Entity\\Task	1705312800	a:6:{s:2:"id";s:2:"29";s:4:"name";s:14:"Dolores Muller";s:8:"deadline";s:10:"01-02-2024";s:13:"timeEstimated";s:4:"1560";s:9:"timeSpent";s:4:"1440";s:8:"isActive";s:3:"yes";}	Unknown
218	create	2024-01-15 10:00:00	30	App\\Entity\\Task	1705312800	a:6:{s:2:"id";s:2:"30";s:4:"name";s:19:"Ms. Ova Ullrich Sr.";s:8:"deadline";s:10:"07-01-2024";s:13:"timeEstimated";s:4:"1200";s:9:"timeSpent";s:3:"900";s:8:"isActive";s:3:"yes";}	Unknown
219	create	2024-01-15 10:00:00	31	App\\Entity\\Task	1705312800	a:6:{s:2:"id";s:2:"31";s:4:"name";s:19:"Edison O'Reilly Sr.";s:8:"deadline";s:10:"31-01-2024";s:13:"timeEstimated";s:3:"900";s:9:"timeSpent";s:4:"1500";s:8:"isActive";s:3:"yes";}	Unknown
220	create	2024-01-15 10:00:00	32	App\\Entity\\Task	1705312800	a:6:{s:2:"id";s:2:"32";s:4:"name";s:13:"Gilda Hegmann";s:8:"deadline";s:10:"19-01-2024";s:13:"timeEstimated";s:4:"1560";s:9:"timeSpent";s:4:"1080";s:8:"isActive";s:3:"yes";}	Unknown
221	create	2024-01-15 10:00:00	33	App\\Entity\\Task	1705312800	a:6:{s:2:"id";s:2:"33";s:4:"name";s:11:"Lou Farrell";s:8:"deadline";s:10:"05-01-2024";s:13:"timeEstimated";s:4:"1200";s:9:"timeSpent";s:3:"900";s:8:"isActive";s:3:"yes";}	Unknown
222	create	2024-01-15 10:00:00	34	App\\Entity\\Task	1705312800	a:6:{s:2:"id";s:2:"34";s:4:"name";s:13:"Dorian Kihn V";s:8:"deadline";s:10:"26-01-2024";s:13:"timeEstimated";s:4:"1800";s:9:"timeSpent";s:4:"1620";s:8:"isActive";s:3:"yes";}	Unknown
223	create	2024-01-15 10:00:00	35	App\\Entity\\Task	1705312800	a:6:{s:2:"id";s:2:"35";s:4:"name";s:15:"Domenico Conroy";s:8:"deadline";s:10:"19-01-2024";s:13:"timeEstimated";s:4:"1020";s:9:"timeSpent";s:4:"1380";s:8:"isActive";s:3:"yes";}	Unknown
224	create	2024-01-15 10:00:00	36	App\\Entity\\Task	1705312800	a:6:{s:2:"id";s:2:"36";s:4:"name";s:10:"Rey Rippin";s:8:"deadline";s:10:"25-12-2023";s:13:"timeEstimated";s:4:"1440";s:9:"timeSpent";s:4:"1320";s:8:"isActive";s:3:"yes";}	Unknown
225	create	2024-01-15 10:00:00	28	App\\Entity\\Document	1705312800	a:4:{s:2:"id";s:2:"28";s:4:"name";s:5:"Green";s:8:"isActive";s:3:"yes";s:5:"files";s:28:"Brandon Schamberger (ID: 16)";}	Unknown
226	create	2024-01-15 10:00:00	29	App\\Entity\\Document	1705312800	a:4:{s:2:"id";s:2:"29";s:4:"name";s:7:"DimGray";s:8:"isActive";s:3:"yes";s:5:"files";s:21:"Vern Emmerich (ID: 3)";}	Unknown
227	create	2024-01-15 10:00:00	30	App\\Entity\\Document	1705312800	a:4:{s:2:"id";s:2:"30";s:4:"name";s:5:"White";s:8:"isActive";s:3:"yes";s:5:"files";s:27:"Werner Smitham Sr. (ID: 19)";}	Unknown
228	create	2024-01-15 10:00:00	31	App\\Entity\\Document	1705312800	a:4:{s:2:"id";s:2:"31";s:4:"name";s:6:"Orchid";s:8:"isActive";s:3:"yes";s:5:"files";s:34:"Prof. Sterling Swaniawski (ID: 11)";}	Unknown
229	create	2024-01-15 10:00:00	32	App\\Entity\\Document	1705312800	a:4:{s:2:"id";s:2:"32";s:4:"name";s:13:"PaleTurquoise";s:8:"isActive";s:3:"yes";s:5:"files";s:21:"Freda Kohler (ID: 18)";}	Unknown
230	create	2024-01-15 10:00:00	33	App\\Entity\\Document	1705312800	a:4:{s:2:"id";s:2:"33";s:4:"name";s:6:"Maroon";s:8:"isActive";s:3:"yes";s:5:"files";s:25:"Ms. Loren Jacobi (ID: 20)";}	Unknown
231	create	2024-01-15 10:00:00	34	App\\Entity\\Document	1705312800	a:4:{s:2:"id";s:2:"34";s:4:"name";s:8:"SeaShell";s:8:"isActive";s:3:"yes";s:5:"files";s:21:"Hassie Kozey (ID: 17)";}	Unknown
232	create	2024-01-15 10:00:00	35	App\\Entity\\Document	1705312800	a:4:{s:2:"id";s:2:"35";s:4:"name";s:16:"MediumAquaMarine";s:8:"isActive";s:3:"yes";s:5:"files";s:37:"Prof. Yasmine Macejkovic PhD (ID: 13)";}	Unknown
233	create	2024-01-15 10:00:00	36	App\\Entity\\Document	1705312800	a:4:{s:2:"id";s:2:"36";s:4:"name";s:9:"GoldenRod";s:8:"isActive";s:3:"yes";s:5:"files";s:23:"Alena Armstrong (ID: 7)";}	Unknown
234	create	2024-01-15 10:00:00	5	App\\Entity\\Client	1705312800	a:5:{s:2:"id";s:1:"5";s:4:"name";s:13:"Lazaro Spinka";s:11:"description";s:160:"Qui illo excepturi dolores architecto omnis laboriosam dolor temporibus. Adipisci odit dolore repudiandae ea dolores dolorum. Molestiae vel quam alias deserunt.";s:14:"tokenCreatedAt";s:19:"15-01-2024 10:00:00";s:8:"isActive";s:3:"yes";}	Unknown
235	create	2024-01-15 10:00:00	9	App\\Entity\\Contact	1705312800	a:3:{s:2:"id";s:1:"9";s:5:"value";s:12:"712.815.8718";s:8:"isActive";s:3:"yes";}	Unknown
236	create	2024-01-15 10:00:00	10	App\\Entity\\Contact	1705312800	a:3:{s:2:"id";s:2:"10";s:5:"value";s:17:"herta36@yahoo.com";s:8:"isActive";s:3:"yes";}	Unknown
237	create	2024-01-15 10:00:00	13	App\\Entity\\Project	1705312800	a:3:{s:2:"id";s:2:"13";s:4:"name";s:18:"Izabella Gleichner";s:8:"isActive";s:3:"yes";}	Unknown
238	create	2024-01-15 10:00:00	14	App\\Entity\\Project	1705312800	a:3:{s:2:"id";s:2:"14";s:4:"name";s:17:"Rudolph Romaguera";s:8:"isActive";s:3:"yes";}	Unknown
239	create	2024-01-15 10:00:00	15	App\\Entity\\Project	1705312800	a:3:{s:2:"id";s:2:"15";s:4:"name";s:26:"Mr. Domenico Gleichner PhD";s:8:"isActive";s:3:"yes";}	Unknown
240	create	2024-01-15 10:00:00	37	App\\Entity\\Task	1705312800	a:6:{s:2:"id";s:2:"37";s:4:"name";s:17:"Mr. Johan Friesen";s:8:"deadline";s:10:"09-01-2024";s:13:"timeEstimated";s:4:"1320";s:9:"timeSpent";s:4:"1320";s:8:"isActive";s:3:"yes";}	Unknown
241	create	2024-01-15 10:00:00	38	App\\Entity\\Task	1705312800	a:6:{s:2:"id";s:2:"38";s:4:"name";s:21:"Prof. Reece Gutkowski";s:8:"deadline";s:10:"21-01-2024";s:13:"timeEstimated";s:4:"1500";s:9:"timeSpent";s:4:"1560";s:8:"isActive";s:3:"yes";}	Unknown
242	create	2024-01-15 10:00:00	39	App\\Entity\\Task	1705312800	a:6:{s:2:"id";s:2:"39";s:4:"name";s:19:"Prof. Edd Mills Sr.";s:8:"deadline";s:10:"16-12-2023";s:13:"timeEstimated";s:4:"1320";s:9:"timeSpent";s:4:"1260";s:8:"isActive";s:3:"yes";}	Unknown
243	create	2024-01-15 10:00:00	40	App\\Entity\\Task	1705312800	a:6:{s:2:"id";s:2:"40";s:4:"name";s:22:"Mrs. Maybell Aufderhar";s:8:"deadline";s:10:"12-01-2024";s:13:"timeEstimated";s:4:"1380";s:9:"timeSpent";s:4:"1560";s:8:"isActive";s:3:"yes";}	Unknown
244	create	2024-01-15 10:00:00	41	App\\Entity\\Task	1705312800	a:6:{s:2:"id";s:2:"41";s:4:"name";s:16:"Elena Gusikowski";s:8:"deadline";s:10:"01-02-2024";s:13:"timeEstimated";s:4:"1560";s:9:"timeSpent";s:4:"1740";s:8:"isActive";s:3:"yes";}	Unknown
245	create	2024-01-15 10:00:00	42	App\\Entity\\Task	1705312800	a:6:{s:2:"id";s:2:"42";s:4:"name";s:17:"Mr. Cleve Sanford";s:8:"deadline";s:10:"30-12-2023";s:13:"timeEstimated";s:4:"1440";s:9:"timeSpent";s:4:"1680";s:8:"isActive";s:3:"yes";}	Unknown
246	create	2024-01-15 10:00:00	43	App\\Entity\\Task	1705312800	a:6:{s:2:"id";s:2:"43";s:4:"name";s:25:"Prof. Noah Macejkovic DVM";s:8:"deadline";s:10:"06-01-2024";s:13:"timeEstimated";s:4:"1200";s:9:"timeSpent";s:4:"1260";s:8:"isActive";s:3:"yes";}	Unknown
247	create	2024-01-15 10:00:00	44	App\\Entity\\Task	1705312800	a:6:{s:2:"id";s:2:"44";s:4:"name";s:17:"Ms. Annie Quitzon";s:8:"deadline";s:10:"14-01-2024";s:13:"timeEstimated";s:4:"1440";s:9:"timeSpent";s:3:"900";s:8:"isActive";s:3:"yes";}	Unknown
248	create	2024-01-15 10:00:00	45	App\\Entity\\Task	1705312800	a:6:{s:2:"id";s:2:"45";s:4:"name";s:27:"Mrs. Gregoria Rodriguez Jr.";s:8:"deadline";s:10:"07-02-2024";s:13:"timeEstimated";s:4:"1560";s:9:"timeSpent";s:4:"1260";s:8:"isActive";s:3:"yes";}	Unknown
249	create	2024-01-15 10:00:00	37	App\\Entity\\Document	1705312800	a:4:{s:2:"id";s:2:"37";s:4:"name";s:13:"DarkTurquoise";s:8:"isActive";s:3:"yes";s:5:"files";s:23:"Sydney Jacobson (ID: 9)";}	Unknown
250	create	2024-01-15 10:00:00	38	App\\Entity\\Document	1705312800	a:4:{s:2:"id";s:2:"38";s:4:"name";s:4:"Plum";s:8:"isActive";s:3:"yes";s:5:"files";s:20:"Kavon Larson (ID: 8)";}	Unknown
251	create	2024-01-15 10:00:00	39	App\\Entity\\Document	1705312800	a:4:{s:2:"id";s:2:"39";s:4:"name";s:6:"Purple";s:8:"isActive";s:3:"yes";s:5:"files";s:21:"Hassie Kozey (ID: 17)";}	Unknown
252	create	2024-01-15 10:00:00	40	App\\Entity\\Document	1705312800	a:4:{s:2:"id";s:2:"40";s:4:"name";s:5:"White";s:8:"isActive";s:3:"yes";s:5:"files";s:25:"Rosamond Anderson (ID: 1)";}	Unknown
253	create	2024-01-15 10:00:00	41	App\\Entity\\Document	1705312800	a:4:{s:2:"id";s:2:"41";s:4:"name";s:5:"Olive";s:8:"isActive";s:3:"yes";s:5:"files";s:20:"Alfonzo Hill (ID: 4)";}	Unknown
254	create	2024-01-15 10:00:00	42	App\\Entity\\Document	1705312800	a:4:{s:2:"id";s:2:"42";s:4:"name";s:9:"Turquoise";s:8:"isActive";s:3:"yes";s:5:"files";s:21:"Freda Kohler (ID: 18)";}	Unknown
255	create	2024-01-15 10:00:00	43	App\\Entity\\Document	1705312800	a:4:{s:2:"id";s:2:"43";s:4:"name";s:7:"DimGray";s:8:"isActive";s:3:"yes";s:5:"files";s:27:"Werner Smitham Sr. (ID: 19)";}	Unknown
256	create	2024-01-15 10:00:00	44	App\\Entity\\Document	1705312800	a:4:{s:2:"id";s:2:"44";s:4:"name";s:16:"MediumAquaMarine";s:8:"isActive";s:3:"yes";s:5:"files";s:31:"Miss Abigayle Rohan PhD (ID: 5)";}	Unknown
257	create	2024-01-15 10:00:00	45	App\\Entity\\Document	1705312800	a:4:{s:2:"id";s:2:"45";s:4:"name";s:6:"Salmon";s:8:"isActive";s:3:"yes";s:5:"files";s:28:"Miss Janis Abernathy (ID: 2)";}	Unknown
258	create	2024-01-15 10:00:00	6	App\\Entity\\Client	1705312800	a:5:{s:2:"id";s:1:"6";s:4:"name";s:15:"Trever Schiller";s:11:"description";s:103:"Quaerat ab nesciunt inventore laboriosam. Architecto ut animi non minima non. Ut dolorem eum in ea eum.";s:14:"tokenCreatedAt";s:19:"15-01-2024 10:00:00";s:8:"isActive";s:3:"yes";}	Unknown
259	create	2024-01-15 10:00:00	11	App\\Entity\\Contact	1705312800	a:3:{s:2:"id";s:2:"11";s:5:"value";s:15:"+1-713-272-8204";s:8:"isActive";s:3:"yes";}	Unknown
260	create	2024-01-15 10:00:00	12	App\\Entity\\Contact	1705312800	a:3:{s:2:"id";s:2:"12";s:5:"value";s:25:"wolf.margarette@stark.com";s:8:"isActive";s:3:"yes";}	Unknown
261	create	2024-01-15 10:00:00	16	App\\Entity\\Project	1705312800	a:3:{s:2:"id";s:2:"16";s:4:"name";s:16:"Laney Kuhlman II";s:8:"isActive";s:3:"yes";}	Unknown
262	create	2024-01-15 10:00:00	17	App\\Entity\\Project	1705312800	a:3:{s:2:"id";s:2:"17";s:4:"name";s:14:"Sigrid Jenkins";s:8:"isActive";s:3:"yes";}	Unknown
263	create	2024-01-15 10:00:00	18	App\\Entity\\Project	1705312800	a:3:{s:2:"id";s:2:"18";s:4:"name";s:12:"Elroy Hamill";s:8:"isActive";s:3:"yes";}	Unknown
264	create	2024-01-15 10:00:00	46	App\\Entity\\Task	1705312800	a:6:{s:2:"id";s:2:"46";s:4:"name";s:20:"Marquise McClure DDS";s:8:"deadline";s:10:"03-02-2024";s:13:"timeEstimated";s:4:"1020";s:9:"timeSpent";s:4:"1620";s:8:"isActive";s:3:"yes";}	Unknown
265	create	2024-01-15 10:00:00	47	App\\Entity\\Task	1705312800	a:6:{s:2:"id";s:2:"47";s:4:"name";s:12:"Tess Lockman";s:8:"deadline";s:10:"03-02-2024";s:13:"timeEstimated";s:4:"1380";s:9:"timeSpent";s:4:"1500";s:8:"isActive";s:3:"yes";}	Unknown
266	create	2024-01-15 10:00:00	48	App\\Entity\\Task	1705312800	a:6:{s:2:"id";s:2:"48";s:4:"name";s:12:"Madie Zulauf";s:8:"deadline";s:10:"27-01-2024";s:13:"timeEstimated";s:3:"900";s:9:"timeSpent";s:4:"1140";s:8:"isActive";s:3:"yes";}	Unknown
267	create	2024-01-15 10:00:00	49	App\\Entity\\Task	1705312800	a:6:{s:2:"id";s:2:"49";s:4:"name";s:11:"Bette Lesch";s:8:"deadline";s:10:"18-12-2023";s:13:"timeEstimated";s:4:"1380";s:9:"timeSpent";s:4:"1200";s:8:"isActive";s:3:"yes";}	Unknown
268	create	2024-01-15 10:00:00	50	App\\Entity\\Task	1705312800	a:6:{s:2:"id";s:2:"50";s:4:"name";s:15:"Madeline Deckow";s:8:"deadline";s:10:"09-02-2024";s:13:"timeEstimated";s:4:"1380";s:9:"timeSpent";s:4:"1500";s:8:"isActive";s:3:"yes";}	Unknown
269	create	2024-01-15 10:00:00	51	App\\Entity\\Task	1705312800	a:6:{s:2:"id";s:2:"51";s:4:"name";s:11:"Asia Daniel";s:8:"deadline";s:10:"27-01-2024";s:13:"timeEstimated";s:4:"1800";s:9:"timeSpent";s:4:"1440";s:8:"isActive";s:3:"yes";}	Unknown
270	create	2024-01-15 10:00:00	52	App\\Entity\\Task	1705312800	a:6:{s:2:"id";s:2:"52";s:4:"name";s:14:"Rosalee Maggio";s:8:"deadline";s:10:"01-02-2024";s:13:"timeEstimated";s:4:"1200";s:9:"timeSpent";s:4:"1620";s:8:"isActive";s:3:"yes";}	Unknown
271	create	2024-01-15 10:00:00	53	App\\Entity\\Task	1705312800	a:6:{s:2:"id";s:2:"53";s:4:"name";s:15:"Rhea Williamson";s:8:"deadline";s:10:"28-12-2023";s:13:"timeEstimated";s:4:"1140";s:9:"timeSpent";s:4:"1800";s:8:"isActive";s:3:"yes";}	Unknown
272	create	2024-01-15 10:00:00	54	App\\Entity\\Task	1705312800	a:6:{s:2:"id";s:2:"54";s:4:"name";s:23:"Mrs. Michelle Considine";s:8:"deadline";s:10:"10-02-2024";s:13:"timeEstimated";s:3:"960";s:9:"timeSpent";s:4:"1800";s:8:"isActive";s:3:"yes";}	Unknown
273	create	2024-01-15 10:00:00	46	App\\Entity\\Document	1705312800	a:4:{s:2:"id";s:2:"46";s:4:"name";s:9:"OrangeRed";s:8:"isActive";s:3:"yes";s:5:"files";s:28:"Miss Janis Abernathy (ID: 2)";}	Unknown
274	create	2024-01-15 10:00:00	47	App\\Entity\\Document	1705312800	a:4:{s:2:"id";s:2:"47";s:4:"name";s:8:"DarkBlue";s:8:"isActive";s:3:"yes";s:5:"files";s:21:"Hassie Kozey (ID: 17)";}	Unknown
275	create	2024-01-15 10:00:00	48	App\\Entity\\Document	1705312800	a:4:{s:2:"id";s:2:"48";s:4:"name";s:9:"Chocolate";s:8:"isActive";s:3:"yes";s:5:"files";s:23:"Wiley Barton I (ID: 15)";}	Unknown
276	create	2024-01-15 10:00:00	49	App\\Entity\\Document	1705312800	a:4:{s:2:"id";s:2:"49";s:4:"name";s:4:"Navy";s:8:"isActive";s:3:"yes";s:5:"files";s:23:"Sydney Jacobson (ID: 9)";}	Unknown
277	create	2024-01-15 10:00:00	50	App\\Entity\\Document	1705312800	a:4:{s:2:"id";s:2:"50";s:4:"name";s:12:"LemonChiffon";s:8:"isActive";s:3:"yes";s:5:"files";s:21:"Hassie Kozey (ID: 17)";}	Unknown
278	create	2024-01-15 10:00:00	51	App\\Entity\\Document	1705312800	a:4:{s:2:"id";s:2:"51";s:4:"name";s:10:"DarkOrchid";s:8:"isActive";s:3:"yes";s:5:"files";s:27:"Werner Smitham Sr. (ID: 19)";}	Unknown
279	create	2024-01-15 10:00:00	52	App\\Entity\\Document	1705312800	a:4:{s:2:"id";s:2:"52";s:4:"name";s:15:"MediumVioletRed";s:8:"isActive";s:3:"yes";s:5:"files";s:23:"Alena Armstrong (ID: 7)";}	Unknown
280	create	2024-01-15 10:00:00	53	App\\Entity\\Document	1705312800	a:4:{s:2:"id";s:2:"53";s:4:"name";s:4:"Plum";s:8:"isActive";s:3:"yes";s:5:"files";s:20:"Alfonzo Hill (ID: 4)";}	Unknown
281	create	2024-01-15 10:00:00	54	App\\Entity\\Document	1705312800	a:4:{s:2:"id";s:2:"54";s:4:"name";s:8:"Moccasin";s:8:"isActive";s:3:"yes";s:5:"files";s:31:"Miss Abigayle Rohan PhD (ID: 5)";}	Unknown
282	create	2024-01-15 10:00:00	7	App\\Entity\\Client	1705312800	a:5:{s:2:"id";s:1:"7";s:4:"name";s:13:"Dane Ondricka";s:11:"description";s:161:"Nam non corporis libero quisquam error voluptatem. Voluptatibus incidunt unde itaque facere facere veritatis. Ea itaque velit a veniam nostrum quasi repellendus.";s:14:"tokenCreatedAt";s:19:"15-01-2024 10:00:00";s:8:"isActive";s:3:"yes";}	Unknown
283	create	2024-01-15 10:00:00	13	App\\Entity\\Contact	1705312800	a:3:{s:2:"id";s:2:"13";s:5:"value";s:12:"530-252-0416";s:8:"isActive";s:3:"yes";}	Unknown
284	create	2024-01-15 10:00:00	14	App\\Entity\\Contact	1705312800	a:3:{s:2:"id";s:2:"14";s:5:"value";s:17:"ggibson@kuhic.com";s:8:"isActive";s:3:"yes";}	Unknown
285	create	2024-01-15 10:00:00	19	App\\Entity\\Project	1705312800	a:3:{s:2:"id";s:2:"19";s:4:"name";s:12:"Noemi Torphy";s:8:"isActive";s:3:"yes";}	Unknown
286	create	2024-01-15 10:00:00	20	App\\Entity\\Project	1705312800	a:3:{s:2:"id";s:2:"20";s:4:"name";s:17:"Mrs. Alice Becker";s:8:"isActive";s:3:"yes";}	Unknown
287	create	2024-01-15 10:00:00	21	App\\Entity\\Project	1705312800	a:3:{s:2:"id";s:2:"21";s:4:"name";s:15:"Dr. Kyle Hammes";s:8:"isActive";s:3:"yes";}	Unknown
321	create	2024-01-15 10:00:00	64	App\\Entity\\Document	1705312800	a:4:{s:2:"id";s:2:"64";s:4:"name";s:5:"White";s:8:"isActive";s:3:"yes";s:5:"files";s:28:"Miss Janis Abernathy (ID: 2)";}	Unknown
288	create	2024-01-15 10:00:00	55	App\\Entity\\Task	1705312800	a:6:{s:2:"id";s:2:"55";s:4:"name";s:17:"Mabelle Schroeder";s:8:"deadline";s:10:"24-12-2023";s:13:"timeEstimated";s:4:"1080";s:9:"timeSpent";s:4:"1140";s:8:"isActive";s:3:"yes";}	Unknown
289	create	2024-01-15 10:00:00	56	App\\Entity\\Task	1705312800	a:6:{s:2:"id";s:2:"56";s:4:"name";s:17:"Darlene Bergstrom";s:8:"deadline";s:10:"02-02-2024";s:13:"timeEstimated";s:4:"1620";s:9:"timeSpent";s:4:"1800";s:8:"isActive";s:3:"yes";}	Unknown
290	create	2024-01-15 10:00:00	57	App\\Entity\\Task	1705312800	a:6:{s:2:"id";s:2:"57";s:4:"name";s:21:"Faustino Lindgren III";s:8:"deadline";s:10:"06-01-2024";s:13:"timeEstimated";s:4:"1500";s:9:"timeSpent";s:4:"1800";s:8:"isActive";s:3:"yes";}	Unknown
291	create	2024-01-15 10:00:00	58	App\\Entity\\Task	1705312800	a:6:{s:2:"id";s:2:"58";s:4:"name";s:13:"Braden Hirthe";s:8:"deadline";s:10:"04-02-2024";s:13:"timeEstimated";s:4:"1620";s:9:"timeSpent";s:4:"1440";s:8:"isActive";s:3:"yes";}	Unknown
292	create	2024-01-15 10:00:00	59	App\\Entity\\Task	1705312800	a:6:{s:2:"id";s:2:"59";s:4:"name";s:17:"Kavon Carroll III";s:8:"deadline";s:10:"05-01-2024";s:13:"timeEstimated";s:4:"1800";s:9:"timeSpent";s:4:"1260";s:8:"isActive";s:3:"yes";}	Unknown
293	create	2024-01-15 10:00:00	60	App\\Entity\\Task	1705312800	a:6:{s:2:"id";s:2:"60";s:4:"name";s:14:"Devante Cremin";s:8:"deadline";s:10:"06-01-2024";s:13:"timeEstimated";s:4:"1140";s:9:"timeSpent";s:4:"1380";s:8:"isActive";s:3:"yes";}	Unknown
294	create	2024-01-15 10:00:00	61	App\\Entity\\Task	1705312800	a:6:{s:2:"id";s:2:"61";s:4:"name";s:14:"Easton Streich";s:8:"deadline";s:10:"19-12-2023";s:13:"timeEstimated";s:3:"960";s:9:"timeSpent";s:4:"1140";s:8:"isActive";s:3:"yes";}	Unknown
295	create	2024-01-15 10:00:00	62	App\\Entity\\Task	1705312800	a:6:{s:2:"id";s:2:"62";s:4:"name";s:14:"Jaime Kshlerin";s:8:"deadline";s:10:"08-02-2024";s:13:"timeEstimated";s:3:"960";s:9:"timeSpent";s:4:"1800";s:8:"isActive";s:3:"yes";}	Unknown
296	create	2024-01-15 10:00:00	63	App\\Entity\\Task	1705312800	a:6:{s:2:"id";s:2:"63";s:4:"name";s:21:"Prof. Estelle Wolff V";s:8:"deadline";s:10:"13-01-2024";s:13:"timeEstimated";s:4:"1620";s:9:"timeSpent";s:4:"1740";s:8:"isActive";s:3:"yes";}	Unknown
297	create	2024-01-15 10:00:00	55	App\\Entity\\Document	1705312800	a:4:{s:2:"id";s:2:"55";s:4:"name";s:8:"DarkCyan";s:8:"isActive";s:3:"yes";s:5:"files";s:37:"Prof. Yasmine Macejkovic PhD (ID: 13)";}	Unknown
298	create	2024-01-15 10:00:00	56	App\\Entity\\Document	1705312800	a:4:{s:2:"id";s:2:"56";s:4:"name";s:12:"DarkSeaGreen";s:8:"isActive";s:3:"yes";s:5:"files";s:34:"Prof. Sterling Swaniawski (ID: 11)";}	Unknown
299	create	2024-01-15 10:00:00	57	App\\Entity\\Document	1705312800	a:4:{s:2:"id";s:2:"57";s:4:"name";s:13:"PaleTurquoise";s:8:"isActive";s:3:"yes";s:5:"files";s:28:"Brandon Schamberger (ID: 16)";}	Unknown
300	create	2024-01-15 10:00:00	58	App\\Entity\\Document	1705312800	a:4:{s:2:"id";s:2:"58";s:4:"name";s:7:"Magenta";s:8:"isActive";s:3:"yes";s:5:"files";s:21:"Freda Kohler (ID: 18)";}	Unknown
301	create	2024-01-15 10:00:00	59	App\\Entity\\Document	1705312800	a:4:{s:2:"id";s:2:"59";s:4:"name";s:10:"LightGreen";s:8:"isActive";s:3:"yes";s:5:"files";s:27:"Werner Smitham Sr. (ID: 19)";}	Unknown
302	create	2024-01-15 10:00:00	60	App\\Entity\\Document	1705312800	a:4:{s:2:"id";s:2:"60";s:4:"name";s:13:"PaleVioletRed";s:8:"isActive";s:3:"yes";s:5:"files";s:37:"Prof. Yasmine Macejkovic PhD (ID: 13)";}	Unknown
303	create	2024-01-15 10:00:00	61	App\\Entity\\Document	1705312800	a:4:{s:2:"id";s:2:"61";s:4:"name";s:7:"OldLace";s:8:"isActive";s:3:"yes";s:5:"files";s:23:"Alena Armstrong (ID: 7)";}	Unknown
304	create	2024-01-15 10:00:00	62	App\\Entity\\Document	1705312800	a:4:{s:2:"id";s:2:"62";s:4:"name";s:6:"Tomato";s:8:"isActive";s:3:"yes";s:5:"files";s:25:"Ms. Loren Jacobi (ID: 20)";}	Unknown
305	create	2024-01-15 10:00:00	63	App\\Entity\\Document	1705312800	a:4:{s:2:"id";s:2:"63";s:4:"name";s:5:"Linen";s:8:"isActive";s:3:"yes";s:5:"files";s:21:"Hassie Kozey (ID: 17)";}	Unknown
306	create	2024-01-15 10:00:00	8	App\\Entity\\Client	1705312800	a:5:{s:2:"id";s:1:"8";s:4:"name";s:11:"Torrey Veum";s:11:"description";s:135:"Unde iure occaecati perspiciatis eum animi natus voluptatem. Non quae et nihil rerum et vel omnis. Nulla explicabo aliquam a est animi.";s:14:"tokenCreatedAt";s:19:"15-01-2024 10:00:00";s:8:"isActive";s:3:"yes";}	Unknown
307	create	2024-01-15 10:00:00	15	App\\Entity\\Contact	1705312800	a:3:{s:2:"id";s:2:"15";s:5:"value";s:12:"831-280-1181";s:8:"isActive";s:3:"yes";}	Unknown
308	create	2024-01-15 10:00:00	16	App\\Entity\\Contact	1705312800	a:3:{s:2:"id";s:2:"16";s:5:"value";s:31:"nicholaus.stroman@dietrich.info";s:8:"isActive";s:3:"yes";}	Unknown
309	create	2024-01-15 10:00:00	22	App\\Entity\\Project	1705312800	a:3:{s:2:"id";s:2:"22";s:4:"name";s:15:"Jayme Stamm Sr.";s:8:"isActive";s:3:"yes";}	Unknown
310	create	2024-01-15 10:00:00	23	App\\Entity\\Project	1705312800	a:3:{s:2:"id";s:2:"23";s:4:"name";s:19:"Caterina Barton III";s:8:"isActive";s:3:"yes";}	Unknown
311	create	2024-01-15 10:00:00	24	App\\Entity\\Project	1705312800	a:3:{s:2:"id";s:2:"24";s:4:"name";s:11:"Emmie Grant";s:8:"isActive";s:3:"yes";}	Unknown
312	create	2024-01-15 10:00:00	64	App\\Entity\\Task	1705312800	a:6:{s:2:"id";s:2:"64";s:4:"name";s:22:"Prof. Filiberto Will V";s:8:"deadline";s:10:"27-01-2024";s:13:"timeEstimated";s:4:"1020";s:9:"timeSpent";s:4:"1440";s:8:"isActive";s:3:"yes";}	Unknown
313	create	2024-01-15 10:00:00	65	App\\Entity\\Task	1705312800	a:6:{s:2:"id";s:2:"65";s:4:"name";s:12:"Althea Hayes";s:8:"deadline";s:10:"02-01-2024";s:13:"timeEstimated";s:3:"960";s:9:"timeSpent";s:4:"1020";s:8:"isActive";s:3:"yes";}	Unknown
314	create	2024-01-15 10:00:00	66	App\\Entity\\Task	1705312800	a:6:{s:2:"id";s:2:"66";s:4:"name";s:9:"Dora Moen";s:8:"deadline";s:10:"23-12-2023";s:13:"timeEstimated";s:4:"1080";s:9:"timeSpent";s:4:"1140";s:8:"isActive";s:3:"yes";}	Unknown
315	create	2024-01-15 10:00:00	67	App\\Entity\\Task	1705312800	a:6:{s:2:"id";s:2:"67";s:4:"name";s:19:"Dr. Oren Shields II";s:8:"deadline";s:10:"24-12-2023";s:13:"timeEstimated";s:4:"1560";s:9:"timeSpent";s:4:"1020";s:8:"isActive";s:3:"yes";}	Unknown
316	create	2024-01-15 10:00:00	68	App\\Entity\\Task	1705312800	a:6:{s:2:"id";s:2:"68";s:4:"name";s:20:"Prof. Furman Trantow";s:8:"deadline";s:10:"30-12-2023";s:13:"timeEstimated";s:4:"1260";s:9:"timeSpent";s:4:"1800";s:8:"isActive";s:3:"yes";}	Unknown
317	create	2024-01-15 10:00:00	69	App\\Entity\\Task	1705312800	a:6:{s:2:"id";s:2:"69";s:4:"name";s:20:"Dr. Jasmin Bayer PhD";s:8:"deadline";s:10:"05-01-2024";s:13:"timeEstimated";s:4:"1080";s:9:"timeSpent";s:4:"1020";s:8:"isActive";s:3:"yes";}	Unknown
318	create	2024-01-15 10:00:00	70	App\\Entity\\Task	1705312800	a:6:{s:2:"id";s:2:"70";s:4:"name";s:14:"Bonita Schmitt";s:8:"deadline";s:10:"18-12-2023";s:13:"timeEstimated";s:4:"1260";s:9:"timeSpent";s:4:"1800";s:8:"isActive";s:3:"yes";}	Unknown
319	create	2024-01-15 10:00:00	71	App\\Entity\\Task	1705312800	a:6:{s:2:"id";s:2:"71";s:4:"name";s:14:"Lexi Dickinson";s:8:"deadline";s:10:"28-12-2023";s:13:"timeEstimated";s:4:"1200";s:9:"timeSpent";s:3:"960";s:8:"isActive";s:3:"yes";}	Unknown
320	create	2024-01-15 10:00:00	72	App\\Entity\\Task	1705312800	a:6:{s:2:"id";s:2:"72";s:4:"name";s:15:"Mr. Brain Sipes";s:8:"deadline";s:10:"23-12-2023";s:13:"timeEstimated";s:4:"1200";s:9:"timeSpent";s:4:"1200";s:8:"isActive";s:3:"yes";}	Unknown
322	create	2024-01-15 10:00:00	65	App\\Entity\\Document	1705312800	a:4:{s:2:"id";s:2:"65";s:4:"name";s:9:"AliceBlue";s:8:"isActive";s:3:"yes";s:5:"files";s:28:"Brandon Schamberger (ID: 16)";}	Unknown
323	create	2024-01-15 10:00:00	66	App\\Entity\\Document	1705312800	a:4:{s:2:"id";s:2:"66";s:4:"name";s:11:"GreenYellow";s:8:"isActive";s:3:"yes";s:5:"files";s:25:"Ms. Loren Jacobi (ID: 20)";}	Unknown
324	create	2024-01-15 10:00:00	67	App\\Entity\\Document	1705312800	a:4:{s:2:"id";s:2:"67";s:4:"name";s:5:"Linen";s:8:"isActive";s:3:"yes";s:5:"files";s:21:"Hassie Kozey (ID: 17)";}	Unknown
325	create	2024-01-15 10:00:00	68	App\\Entity\\Document	1705312800	a:4:{s:2:"id";s:2:"68";s:4:"name";s:4:"Cyan";s:8:"isActive";s:3:"yes";s:5:"files";s:27:"Werner Smitham Sr. (ID: 19)";}	Unknown
326	create	2024-01-15 10:00:00	69	App\\Entity\\Document	1705312800	a:4:{s:2:"id";s:2:"69";s:4:"name";s:13:"LightSeaGreen";s:8:"isActive";s:3:"yes";s:5:"files";s:34:"Prof. Sterling Swaniawski (ID: 11)";}	Unknown
327	create	2024-01-15 10:00:00	70	App\\Entity\\Document	1705312800	a:4:{s:2:"id";s:2:"70";s:4:"name";s:6:"Orchid";s:8:"isActive";s:3:"yes";s:5:"files";s:21:"Freda Kohler (ID: 18)";}	Unknown
328	create	2024-01-15 10:00:00	71	App\\Entity\\Document	1705312800	a:4:{s:2:"id";s:2:"71";s:4:"name";s:7:"Magenta";s:8:"isActive";s:3:"yes";s:5:"files";s:25:"Rosamond Anderson (ID: 1)";}	Unknown
329	create	2024-01-15 10:00:00	72	App\\Entity\\Document	1705312800	a:4:{s:2:"id";s:2:"72";s:4:"name";s:11:"LightSalmon";s:8:"isActive";s:3:"yes";s:5:"files";s:31:"Miss Abigayle Rohan PhD (ID: 5)";}	Unknown
330	create	2024-01-15 10:00:00	9	App\\Entity\\Client	1705312800	a:5:{s:2:"id";s:1:"9";s:4:"name";s:10:"Naomie Von";s:11:"description";s:128:"Explicabo tempore eum voluptatem et odit. Accusantium aut dolorem illum commodi quibusdam voluptas rerum. Impedit quo aut atque.";s:14:"tokenCreatedAt";s:19:"15-01-2024 10:00:00";s:8:"isActive";s:3:"yes";}	Unknown
331	create	2024-01-15 10:00:00	17	App\\Entity\\Contact	1705312800	a:3:{s:2:"id";s:2:"17";s:5:"value";s:12:"+17576177247";s:8:"isActive";s:3:"yes";}	Unknown
332	create	2024-01-15 10:00:00	18	App\\Entity\\Contact	1705312800	a:3:{s:2:"id";s:2:"18";s:5:"value";s:25:"parisian.lera@hotmail.com";s:8:"isActive";s:3:"yes";}	Unknown
333	create	2024-01-15 10:00:00	25	App\\Entity\\Project	1705312800	a:3:{s:2:"id";s:2:"25";s:4:"name";s:18:"Dr. Lamar Stehr II";s:8:"isActive";s:3:"yes";}	Unknown
334	create	2024-01-15 10:00:00	26	App\\Entity\\Project	1705312800	a:3:{s:2:"id";s:2:"26";s:4:"name";s:16:"Kellie Dickinson";s:8:"isActive";s:3:"yes";}	Unknown
335	create	2024-01-15 10:00:00	27	App\\Entity\\Project	1705312800	a:3:{s:2:"id";s:2:"27";s:4:"name";s:20:"Mrs. Halie Powlowski";s:8:"isActive";s:3:"yes";}	Unknown
336	create	2024-01-15 10:00:00	73	App\\Entity\\Task	1705312800	a:6:{s:2:"id";s:2:"73";s:4:"name";s:11:"Keara Pagac";s:8:"deadline";s:10:"17-01-2024";s:13:"timeEstimated";s:4:"1620";s:9:"timeSpent";s:4:"1620";s:8:"isActive";s:3:"yes";}	Unknown
337	create	2024-01-15 10:00:00	74	App\\Entity\\Task	1705312800	a:6:{s:2:"id";s:2:"74";s:4:"name";s:14:"Charles Little";s:8:"deadline";s:10:"02-01-2024";s:13:"timeEstimated";s:3:"960";s:9:"timeSpent";s:4:"1800";s:8:"isActive";s:3:"yes";}	Unknown
338	create	2024-01-15 10:00:00	75	App\\Entity\\Task	1705312800	a:6:{s:2:"id";s:2:"75";s:4:"name";s:16:"Minerva Bogisich";s:8:"deadline";s:10:"23-12-2023";s:13:"timeEstimated";s:4:"1500";s:9:"timeSpent";s:4:"1680";s:8:"isActive";s:3:"yes";}	Unknown
339	create	2024-01-15 10:00:00	76	App\\Entity\\Task	1705312800	a:6:{s:2:"id";s:2:"76";s:4:"name";s:11:"Alice Koepp";s:8:"deadline";s:10:"14-01-2024";s:13:"timeEstimated";s:4:"1740";s:9:"timeSpent";s:4:"1380";s:8:"isActive";s:3:"yes";}	Unknown
340	create	2024-01-15 10:00:00	77	App\\Entity\\Task	1705312800	a:6:{s:2:"id";s:2:"77";s:4:"name";s:19:"Dr. Zachery Quigley";s:8:"deadline";s:10:"22-01-2024";s:13:"timeEstimated";s:4:"1380";s:9:"timeSpent";s:3:"900";s:8:"isActive";s:3:"yes";}	Unknown
341	create	2024-01-15 10:00:00	78	App\\Entity\\Task	1705312800	a:6:{s:2:"id";s:2:"78";s:4:"name";s:15:"Gerhard Wiegand";s:8:"deadline";s:10:"08-01-2024";s:13:"timeEstimated";s:4:"1380";s:9:"timeSpent";s:4:"1620";s:8:"isActive";s:3:"yes";}	Unknown
342	create	2024-01-15 10:00:00	79	App\\Entity\\Task	1705312800	a:6:{s:2:"id";s:2:"79";s:4:"name";s:11:"Ransom Feil";s:8:"deadline";s:10:"12-02-2024";s:13:"timeEstimated";s:4:"1380";s:9:"timeSpent";s:4:"1740";s:8:"isActive";s:3:"yes";}	Unknown
343	create	2024-01-15 10:00:00	80	App\\Entity\\Task	1705312800	a:6:{s:2:"id";s:2:"80";s:4:"name";s:14:"Olaf Bechtelar";s:8:"deadline";s:10:"22-12-2023";s:13:"timeEstimated";s:4:"1560";s:9:"timeSpent";s:4:"1140";s:8:"isActive";s:3:"yes";}	Unknown
344	create	2024-01-15 10:00:00	81	App\\Entity\\Task	1705312800	a:6:{s:2:"id";s:2:"81";s:4:"name";s:18:"Miss Marlen Cassin";s:8:"deadline";s:10:"05-01-2024";s:13:"timeEstimated";s:4:"1080";s:9:"timeSpent";s:3:"900";s:8:"isActive";s:3:"yes";}	Unknown
345	create	2024-01-15 10:00:00	73	App\\Entity\\Document	1705312800	a:4:{s:2:"id";s:2:"73";s:4:"name";s:11:"ForestGreen";s:8:"isActive";s:3:"yes";s:5:"files";s:31:"Miss Abigayle Rohan PhD (ID: 5)";}	Unknown
346	create	2024-01-15 10:00:00	74	App\\Entity\\Document	1705312800	a:4:{s:2:"id";s:2:"74";s:4:"name";s:9:"LightPink";s:8:"isActive";s:3:"yes";s:5:"files";s:25:"Rosamond Anderson (ID: 1)";}	Unknown
347	create	2024-01-15 10:00:00	75	App\\Entity\\Document	1705312800	a:4:{s:2:"id";s:2:"75";s:4:"name";s:16:"MediumAquaMarine";s:8:"isActive";s:3:"yes";s:5:"files";s:23:"Sydney Jacobson (ID: 9)";}	Unknown
348	create	2024-01-15 10:00:00	76	App\\Entity\\Document	1705312800	a:4:{s:2:"id";s:2:"76";s:4:"name";s:9:"RoyalBlue";s:8:"isActive";s:3:"yes";s:5:"files";s:25:"Mozell Considine (ID: 14)";}	Unknown
349	create	2024-01-15 10:00:00	77	App\\Entity\\Document	1705312800	a:4:{s:2:"id";s:2:"77";s:4:"name";s:9:"LightGray";s:8:"isActive";s:3:"yes";s:5:"files";s:21:"Austyn Kutch (ID: 10)";}	Unknown
350	create	2024-01-15 10:00:00	78	App\\Entity\\Document	1705312800	a:4:{s:2:"id";s:2:"78";s:4:"name";s:4:"Teal";s:8:"isActive";s:3:"yes";s:5:"files";s:23:"Alena Armstrong (ID: 7)";}	Unknown
351	create	2024-01-15 10:00:00	79	App\\Entity\\Document	1705312800	a:4:{s:2:"id";s:2:"79";s:4:"name";s:9:"OrangeRed";s:8:"isActive";s:3:"yes";s:5:"files";s:21:"Freda Kohler (ID: 18)";}	Unknown
352	create	2024-01-15 10:00:00	80	App\\Entity\\Document	1705312800	a:4:{s:2:"id";s:2:"80";s:4:"name";s:9:"OliveDrab";s:8:"isActive";s:3:"yes";s:5:"files";s:23:"Alena Armstrong (ID: 7)";}	Unknown
353	create	2024-01-15 10:00:00	81	App\\Entity\\Document	1705312800	a:4:{s:2:"id";s:2:"81";s:4:"name";s:9:"OrangeRed";s:8:"isActive";s:3:"yes";s:5:"files";s:28:"Brandon Schamberger (ID: 16)";}	Unknown
354	create	2024-01-15 10:00:00	10	App\\Entity\\Client	1705312800	a:5:{s:2:"id";s:2:"10";s:4:"name";s:15:"Rebekah Ullrich";s:11:"description";s:167:"Cupiditate incidunt nostrum culpa numquam praesentium voluptas provident. Aut omnis quo omnis error harum. Occaecati aut blanditiis provident sed adipisci consequatur.";s:14:"tokenCreatedAt";s:19:"15-01-2024 10:00:00";s:8:"isActive";s:3:"yes";}	Unknown
355	create	2024-01-15 10:00:00	19	App\\Entity\\Contact	1705312800	a:3:{s:2:"id";s:2:"19";s:5:"value";s:12:"531.299.9781";s:8:"isActive";s:3:"yes";}	Unknown
356	create	2024-01-15 10:00:00	20	App\\Entity\\Contact	1705312800	a:3:{s:2:"id";s:2:"20";s:5:"value";s:22:"forest13@lueilwitz.com";s:8:"isActive";s:3:"yes";}	Unknown
357	create	2024-01-15 10:00:00	28	App\\Entity\\Project	1705312800	a:3:{s:2:"id";s:2:"28";s:4:"name";s:19:"Dr. Donavon Goyette";s:8:"isActive";s:3:"yes";}	Unknown
358	create	2024-01-15 10:00:00	29	App\\Entity\\Project	1705312800	a:3:{s:2:"id";s:2:"29";s:4:"name";s:12:"Harvey Braun";s:8:"isActive";s:3:"yes";}	Unknown
359	create	2024-01-15 10:00:00	30	App\\Entity\\Project	1705312800	a:3:{s:2:"id";s:2:"30";s:4:"name";s:19:"Mr. Conor Ferry PhD";s:8:"isActive";s:3:"yes";}	Unknown
360	create	2024-01-15 10:00:00	82	App\\Entity\\Task	1705312800	a:6:{s:2:"id";s:2:"82";s:4:"name";s:12:"Tyrell Crist";s:8:"deadline";s:10:"10-01-2024";s:13:"timeEstimated";s:4:"1380";s:9:"timeSpent";s:4:"1560";s:8:"isActive";s:3:"yes";}	Unknown
361	create	2024-01-15 10:00:00	83	App\\Entity\\Task	1705312800	a:6:{s:2:"id";s:2:"83";s:4:"name";s:18:"Mr. Bart Grady Sr.";s:8:"deadline";s:10:"03-01-2024";s:13:"timeEstimated";s:4:"1800";s:9:"timeSpent";s:4:"1620";s:8:"isActive";s:3:"yes";}	Unknown
362	create	2024-01-15 10:00:00	84	App\\Entity\\Task	1705312800	a:6:{s:2:"id";s:2:"84";s:4:"name";s:16:"Wilton Daugherty";s:8:"deadline";s:10:"01-01-2024";s:13:"timeEstimated";s:4:"1020";s:9:"timeSpent";s:4:"1680";s:8:"isActive";s:3:"yes";}	Unknown
363	create	2024-01-15 10:00:00	85	App\\Entity\\Task	1705312800	a:6:{s:2:"id";s:2:"85";s:4:"name";s:23:"Dr. Shemar Runolfsson I";s:8:"deadline";s:10:"12-01-2024";s:13:"timeEstimated";s:4:"1500";s:9:"timeSpent";s:4:"1320";s:8:"isActive";s:3:"yes";}	Unknown
364	create	2024-01-15 10:00:00	86	App\\Entity\\Task	1705312800	a:6:{s:2:"id";s:2:"86";s:4:"name";s:14:"Arielle Russel";s:8:"deadline";s:10:"17-01-2024";s:13:"timeEstimated";s:4:"1080";s:9:"timeSpent";s:4:"1560";s:8:"isActive";s:3:"yes";}	Unknown
365	create	2024-01-15 10:00:00	87	App\\Entity\\Task	1705312800	a:6:{s:2:"id";s:2:"87";s:4:"name";s:20:"Genoveva Cruickshank";s:8:"deadline";s:10:"29-01-2024";s:13:"timeEstimated";s:4:"1680";s:9:"timeSpent";s:4:"1020";s:8:"isActive";s:3:"yes";}	Unknown
366	create	2024-01-15 10:00:00	88	App\\Entity\\Task	1705312800	a:6:{s:2:"id";s:2:"88";s:4:"name";s:25:"Mrs. Beaulah Daugherty MD";s:8:"deadline";s:10:"26-12-2023";s:13:"timeEstimated";s:3:"900";s:9:"timeSpent";s:4:"1740";s:8:"isActive";s:3:"yes";}	Unknown
367	create	2024-01-15 10:00:00	89	App\\Entity\\Task	1705312800	a:6:{s:2:"id";s:2:"89";s:4:"name";s:15:"Reece Block DVM";s:8:"deadline";s:10:"30-12-2023";s:13:"timeEstimated";s:3:"900";s:9:"timeSpent";s:4:"1080";s:8:"isActive";s:3:"yes";}	Unknown
368	create	2024-01-15 10:00:00	90	App\\Entity\\Task	1705312800	a:6:{s:2:"id";s:2:"90";s:4:"name";s:12:"Amanda Ferry";s:8:"deadline";s:10:"11-01-2024";s:13:"timeEstimated";s:4:"1740";s:9:"timeSpent";s:3:"900";s:8:"isActive";s:3:"yes";}	Unknown
369	create	2024-01-15 10:00:00	82	App\\Entity\\Document	1705312800	a:4:{s:2:"id";s:2:"82";s:4:"name";s:5:"Azure";s:8:"isActive";s:3:"yes";s:5:"files";s:34:"Prof. Sterling Swaniawski (ID: 11)";}	Unknown
370	create	2024-01-15 10:00:00	83	App\\Entity\\Document	1705312800	a:4:{s:2:"id";s:2:"83";s:4:"name";s:8:"Moccasin";s:8:"isActive";s:3:"yes";s:5:"files";s:25:"Mozell Considine (ID: 14)";}	Unknown
371	create	2024-01-15 10:00:00	84	App\\Entity\\Document	1705312800	a:4:{s:2:"id";s:2:"84";s:4:"name";s:9:"LightBlue";s:8:"isActive";s:3:"yes";s:5:"files";s:25:"Mozell Considine (ID: 14)";}	Unknown
372	create	2024-01-15 10:00:00	85	App\\Entity\\Document	1705312800	a:4:{s:2:"id";s:2:"85";s:4:"name";s:6:"Yellow";s:8:"isActive";s:3:"yes";s:5:"files";s:37:"Prof. Yasmine Macejkovic PhD (ID: 13)";}	Unknown
373	create	2024-01-15 10:00:00	86	App\\Entity\\Document	1705312800	a:4:{s:2:"id";s:2:"86";s:4:"name";s:4:"Aqua";s:8:"isActive";s:3:"yes";s:5:"files";s:21:"Austyn Kutch (ID: 10)";}	Unknown
374	create	2024-01-15 10:00:00	87	App\\Entity\\Document	1705312800	a:4:{s:2:"id";s:2:"87";s:4:"name";s:6:"Orange";s:8:"isActive";s:3:"yes";s:5:"files";s:21:"Austyn Kutch (ID: 10)";}	Unknown
375	create	2024-01-15 10:00:00	88	App\\Entity\\Document	1705312800	a:4:{s:2:"id";s:2:"88";s:4:"name";s:12:"MidnightBlue";s:8:"isActive";s:3:"yes";s:5:"files";s:26:"Prof. Newell Robel (ID: 6)";}	Unknown
376	create	2024-01-15 10:00:00	89	App\\Entity\\Document	1705312800	a:4:{s:2:"id";s:2:"89";s:4:"name";s:4:"Pink";s:8:"isActive";s:3:"yes";s:5:"files";s:31:"Miss Abigayle Rohan PhD (ID: 5)";}	Unknown
377	create	2024-01-15 10:00:00	90	App\\Entity\\Document	1705312800	a:4:{s:2:"id";s:2:"90";s:4:"name";s:11:"GreenYellow";s:8:"isActive";s:3:"yes";s:5:"files";s:25:"Mozell Considine (ID: 14)";}	Unknown
378	create	2024-01-15 10:00:00	1	App\\Entity\\Address	1705312800	a:10:{s:2:"id";s:1:"1";s:4:"city";s:7:"Eloyton";s:6:"region";s:37:"4800 Rippin Ferry\nStoneview, CT 10026";s:8:"district";s:50:"97438 Olson Circles\nEast Savionberg, AZ 60532-8116";s:8:"postCode";s:10:"88122-7732";s:6:"street";s:16:"75065 Agnes Lake";s:8:"building";s:3:"135";s:9:"apartment";s:3:"171";s:7:"comment";s:15:"Deion Braun DVM";s:8:"isActive";s:3:"yes";}	Unknown
379	create	2024-01-15 10:00:00	2	App\\Entity\\Address	1705312800	a:10:{s:2:"id";s:1:"2";s:4:"city";s:15:"Breitenbergland";s:6:"region";s:38:"8886 Fay Crossing\nNathenside, MS 17926";s:8:"district";s:52:"27681 Kohler Pass Apt. 520\nSouth Bridgette, AK 47706";s:8:"postCode";s:5:"54654";s:6:"street";s:18:"48292 Steuber Pike";s:8:"building";s:3:"107";s:9:"apartment";s:2:"90";s:7:"comment";s:12:"Curtis Olson";s:8:"isActive";s:3:"yes";}	Unknown
380	create	2024-01-15 10:00:00	3	App\\Entity\\Address	1705312800	a:10:{s:2:"id";s:1:"3";s:4:"city";s:11:"North Velda";s:6:"region";s:38:"87684 Susie Wells\nDevinmouth, NY 24184";s:8:"district";s:40:"8544 Vinnie Mission\nNew Dayana, CA 29933";s:8:"postCode";s:5:"57276";s:6:"street";s:17:"31678 Ford Garden";s:8:"building";s:3:"189";s:9:"apartment";s:2:"78";s:7:"comment";s:14:"Elijah Schmidt";s:8:"isActive";s:3:"yes";}	Unknown
381	create	2024-01-15 10:00:00	4	App\\Entity\\Address	1705312800	a:10:{s:2:"id";s:1:"4";s:4:"city";s:11:"Lourdesfort";s:6:"region";s:59:"63237 Nikolaus Dale Apt. 568\nNew Michaelaton, DE 42957-0038";s:8:"district";s:56:"743 Schamberger Grove Apt. 347\nSpinkastad, WY 98882-8419";s:8:"postCode";s:10:"42000-5748";s:6:"street";s:16:"5945 Torp Center";s:8:"building";s:3:"147";s:9:"apartment";s:3:"110";s:7:"comment";s:12:"Brandy White";s:8:"isActive";s:3:"yes";}	Unknown
382	create	2024-01-15 10:00:00	5	App\\Entity\\Address	1705312800	a:10:{s:2:"id";s:1:"5";s:4:"city";s:10:"Keyonmouth";s:6:"region";s:44:"8984 Evangeline Road\nWest Precious, SC 02553";s:8:"district";s:43:"821 Russel Mews\nLake Laverne, MS 21031-9677";s:8:"postCode";s:5:"74906";s:6:"street";s:22:"60435 Johnston Passage";s:8:"building";s:2:"12";s:9:"apartment";s:2:"53";s:7:"comment";s:12:"Aliyah Emard";s:8:"isActive";s:3:"yes";}	Unknown
383	create	2024-01-15 10:00:00	6	App\\Entity\\Address	1705312800	a:10:{s:2:"id";s:1:"6";s:4:"city";s:17:"New Elfriedahaven";s:6:"region";s:47:"685 Lueilwitz Estate\nLake Derick, ME 74023-5172";s:8:"district";s:40:"446 Reta Centers\nFeilbury, MS 74720-6505";s:8:"postCode";s:10:"17628-3517";s:6:"street";s:17:"491 Jaren Circles";s:8:"building";s:3:"143";s:9:"apartment";s:2:"81";s:7:"comment";s:19:"Dr. Sandra Lind Sr.";s:8:"isActive";s:3:"yes";}	Unknown
384	create	2024-01-15 10:00:00	7	App\\Entity\\Address	1705312800	a:10:{s:2:"id";s:1:"7";s:4:"city";s:13:"Mohammadburgh";s:6:"region";s:45:"8006 Josue Ramp Apt. 601\nClemmieton, WA 01504";s:8:"district";s:52:"10178 Tianna Stream Apt. 697\nLeuschkehaven, KY 67962";s:8:"postCode";s:10:"86200-0995";s:6:"street";s:26:"33645 Paolo Isle Suite 230";s:8:"building";s:2:"55";s:9:"apartment";s:3:"115";s:7:"comment";s:13:"Milan Bernier";s:8:"isActive";s:3:"yes";}	Unknown
385	create	2024-01-15 10:00:00	8	App\\Entity\\Address	1705312800	a:10:{s:2:"id";s:1:"8";s:4:"city";s:11:"East Marlee";s:6:"region";s:49:"496 Dibbert Pine\nPort Kianachester, AZ 05590-7654";s:8:"district";s:56:"46882 Hector Canyon Suite 393\nLake Tyrese, ME 27534-3845";s:8:"postCode";s:10:"87442-9700";s:6:"street";s:21:"865 Jeramy Expressway";s:8:"building";s:3:"175";s:9:"apartment";s:2:"95";s:7:"comment";s:21:"Miss Tania Marvin PhD";s:8:"isActive";s:3:"yes";}	Unknown
386	create	2024-01-15 10:00:00	9	App\\Entity\\Address	1705312800	a:10:{s:2:"id";s:1:"9";s:4:"city";s:11:"Ryanborough";s:6:"region";s:46:"5138 Garland Ville\nStromanville, MA 14223-2805";s:8:"district";s:54:"90482 Towne Falls Apt. 278\nLake Stefanieview, MS 85432";s:8:"postCode";s:10:"24541-6650";s:6:"street";s:27:"2890 Andy Overpass Apt. 714";s:8:"building";s:3:"102";s:9:"apartment";s:2:"91";s:7:"comment";s:16:"Barbara Ondricka";s:8:"isActive";s:3:"yes";}	Unknown
387	create	2024-01-15 10:00:00	10	App\\Entity\\Address	1705312800	a:10:{s:2:"id";s:2:"10";s:4:"city";s:11:"Hegmannfort";s:6:"region";s:50:"99348 Santina Path Suite 875\nWunschmouth, MA 62788";s:8:"district";s:38:"4503 Reilly Isle\nLegrosshire, GA 27832";s:8:"postCode";s:10:"59080-0149";s:6:"street";s:18:"83227 Madeline Key";s:8:"building";s:2:"92";s:9:"apartment";s:2:"65";s:7:"comment";s:11:"Joy Stracke";s:8:"isActive";s:3:"yes";}	Unknown
388	create	2024-01-15 10:00:00	11	App\\Entity\\Address	1705312800	a:10:{s:2:"id";s:2:"11";s:4:"city";s:12:"South Trudie";s:6:"region";s:39:"622 Waelchi Fords\nLake Sienna, NE 63226";s:8:"district";s:41:"847 Kayli Prairie\nBobbieborough, CT 89358";s:8:"postCode";s:10:"99151-6593";s:6:"street";s:31:"70494 Goodwin Causeway Apt. 580";s:8:"building";s:2:"40";s:9:"apartment";s:2:"69";s:7:"comment";s:18:"General Williamson";s:8:"isActive";s:3:"yes";}	Unknown
389	create	2024-01-15 10:00:00	12	App\\Entity\\Address	1705312800	a:10:{s:2:"id";s:2:"12";s:4:"city";s:10:"Wymanshire";s:6:"region";s:49:"5608 Francesca Spur Suite 620\nRunteland, PA 34889";s:8:"district";s:50:"919 Reinger Well Suite 034\nWillischester, NE 86049";s:8:"postCode";s:5:"12007";s:6:"street";s:26:"27390 Stark Locks Apt. 204";s:8:"building";s:3:"139";s:9:"apartment";s:2:"83";s:7:"comment";s:12:"Kari Hilpert";s:8:"isActive";s:3:"yes";}	Unknown
390	create	2024-01-15 10:00:00	13	App\\Entity\\Address	1705312800	a:10:{s:2:"id";s:2:"13";s:4:"city";s:12:"Baumbachland";s:6:"region";s:52:"37806 Everette Views Apt. 787\nSouth Aditya, CA 04767";s:8:"district";s:38:"25761 Lamar Way\nAdamton, CO 68668-0455";s:8:"postCode";s:5:"58674";s:6:"street";s:18:"21750 Koss Prairie";s:8:"building";s:3:"169";s:9:"apartment";s:3:"175";s:7:"comment";s:17:"Antonietta Hudson";s:8:"isActive";s:3:"yes";}	Unknown
391	create	2024-01-15 10:00:00	14	App\\Entity\\Address	1705312800	a:10:{s:2:"id";s:2:"14";s:4:"city";s:17:"North Rodrigotown";s:6:"region";s:53:"4239 Ryan Valleys Apt. 307\nAnnabelside, MN 69845-5128";s:8:"district";s:44:"22178 Tromp Cove Apt. 224\nFordland, NH 33830";s:8:"postCode";s:10:"62127-6407";s:6:"street";s:24:"639 Simone Rest Apt. 440";s:8:"building";s:3:"124";s:9:"apartment";s:3:"103";s:7:"comment";s:13:"Jadyn Murazik";s:8:"isActive";s:3:"yes";}	Unknown
392	create	2024-01-15 10:00:00	15	App\\Entity\\Address	1705312800	a:10:{s:2:"id";s:2:"15";s:4:"city";s:11:"West Evelyn";s:6:"region";s:39:"22263 Torrey Streets\nBodestad, NE 98603";s:8:"district";s:55:"172 Anabelle Turnpike\nWest Annabellmouth, NH 12640-9215";s:8:"postCode";s:5:"20804";s:6:"street";s:19:"2242 Lindgren Track";s:8:"building";s:3:"170";s:9:"apartment";s:3:"189";s:7:"comment";s:14:"Kayli Schinner";s:8:"isActive";s:3:"yes";}	Unknown
393	create	2024-01-15 10:00:00	16	App\\Entity\\Address	1705312800	a:10:{s:2:"id";s:2:"16";s:4:"city";s:11:"Modestoview";s:6:"region";s:41:"2012 Herminio Views\nJaylonhaven, WA 34119";s:8:"district";s:42:"137 Abernathy Manor\nPort Janelle, MN 41290";s:8:"postCode";s:5:"80331";s:6:"street";s:18:"799 Mariano Drives";s:8:"building";s:2:"20";s:9:"apartment";s:2:"35";s:7:"comment";s:14:"Eino Buckridge";s:8:"isActive";s:3:"yes";}	Unknown
394	create	2024-01-15 10:00:00	17	App\\Entity\\Address	1705312800	a:10:{s:2:"id";s:2:"17";s:4:"city";s:11:"Janelleview";s:6:"region";s:50:"7157 Schimmel Neck Suite 007\nSimonisstad, NV 26334";s:8:"district";s:39:"7048 Jerel Corners\nSkylahaven, CO 69703";s:8:"postCode";s:10:"62233-1741";s:6:"street";s:21:"7810 Glover Extension";s:8:"building";s:3:"188";s:9:"apartment";s:2:"74";s:7:"comment";s:12:"Lolita Mertz";s:8:"isActive";s:3:"yes";}	Unknown
395	create	2024-01-15 10:00:00	18	App\\Entity\\Address	1705312800	a:10:{s:2:"id";s:2:"18";s:4:"city";s:11:"Port Carmel";s:6:"region";s:42:"1592 Douglas Junctions\nAnahibury, HI 14574";s:8:"district";s:42:"5457 Terry Vista\nNew Lowell, MN 16614-6995";s:8:"postCode";s:5:"70895";s:6:"street";s:21:"27172 Hermina Squares";s:8:"building";s:3:"196";s:9:"apartment";s:2:"82";s:7:"comment";s:10:"Oran Wolff";s:8:"isActive";s:3:"yes";}	Unknown
396	create	2024-01-15 10:00:00	19	App\\Entity\\Address	1705312800	a:10:{s:2:"id";s:2:"19";s:4:"city";s:9:"Roweburgh";s:6:"region";s:42:"117 Shakira Point\nLake Nakiaberg, NE 57782";s:8:"district";s:49:"2348 Manuela Meadow\nOkunevachester, SC 51672-0411";s:8:"postCode";s:5:"73514";s:6:"street";s:26:"9089 Kelvin Light Apt. 354";s:8:"building";s:3:"178";s:9:"apartment";s:3:"156";s:7:"comment";s:12:"Bria Simonis";s:8:"isActive";s:3:"yes";}	Unknown
397	create	2024-01-15 10:00:00	20	App\\Entity\\Address	1705312800	a:10:{s:2:"id";s:2:"20";s:4:"city";s:16:"North Diegomouth";s:6:"region";s:47:"832 Emerald Heights Apt. 772\nDeanland, AZ 96889";s:8:"district";s:58:"874 Justina Crescent Apt. 864\nO'Connellfort, RI 97814-1855";s:8:"postCode";s:5:"29944";s:6:"street";s:21:"73456 Kamille Springs";s:8:"building";s:2:"83";s:9:"apartment";s:3:"136";s:7:"comment";s:14:"Raleigh Bednar";s:8:"isActive";s:3:"yes";}	Unknown
398	create	2024-01-15 10:00:00	21	App\\Entity\\Address	1705312800	a:10:{s:2:"id";s:2:"21";s:4:"city";s:15:"East Siennaport";s:6:"region";s:40:"470 Wilfredo Rapids\nPort Amaya, KS 20707";s:8:"district";s:38:"55421 Vinnie Prairie\nKihnton, OH 26973";s:8:"postCode";s:5:"21240";s:6:"street";s:29:"648 Johnson Orchard Suite 111";s:8:"building";s:3:"108";s:9:"apartment";s:2:"33";s:7:"comment";s:14:"Chadrick Weber";s:8:"isActive";s:3:"yes";}	Unknown
399	create	2024-01-15 10:00:00	22	App\\Entity\\Address	1705312800	a:10:{s:2:"id";s:2:"22";s:4:"city";s:13:"South Oranton";s:6:"region";s:47:"23579 Johnson Tunnel\nNorachester, MD 18209-0472";s:8:"district";s:38:"1466 Reggie Flats\nRodgertown, AZ 76301";s:8:"postCode";s:10:"67969-3883";s:6:"street";s:30:"48195 Labadie Streets Apt. 070";s:8:"building";s:3:"161";s:9:"apartment";s:3:"128";s:7:"comment";s:13:"Carley Hammes";s:8:"isActive";s:3:"yes";}	Unknown
400	create	2024-01-15 10:00:00	23	App\\Entity\\Address	1705312800	a:10:{s:2:"id";s:2:"23";s:4:"city";s:17:"East Sofiachester";s:6:"region";s:51:"37096 Elijah Squares\nPort Bryonmouth, DE 25561-8065";s:8:"district";s:37:"573 Hane Burgs\nCitlallifurt, NY 74739";s:8:"postCode";s:10:"53262-3573";s:6:"street";s:29:"52083 Nicklaus Alley Apt. 168";s:8:"building";s:2:"96";s:9:"apartment";s:2:"52";s:7:"comment";s:14:"Merle Haag III";s:8:"isActive";s:3:"yes";}	Unknown
401	create	2024-01-15 10:00:00	24	App\\Entity\\Address	1705312800	a:10:{s:2:"id";s:2:"24";s:4:"city";s:12:"Lake Evaport";s:6:"region";s:42:"24459 Kessler Fort\nNew Jada, WI 68222-7278";s:8:"district";s:52:"6330 Helene Station Suite 980\nBergnaumside, ND 61264";s:8:"postCode";s:5:"74317";s:6:"street";s:27:"4542 Breanna Spur Suite 889";s:8:"building";s:2:"42";s:9:"apartment";s:3:"156";s:7:"comment";s:20:"Dr. Lawson VonRueden";s:8:"isActive";s:3:"yes";}	Unknown
402	create	2024-01-15 10:00:00	25	App\\Entity\\Address	1705312800	a:10:{s:2:"id";s:2:"25";s:4:"city";s:13:"Macejkovicton";s:6:"region";s:43:"12661 Zola Orchard\nJeanneton, NY 92734-9770";s:8:"district";s:53:"40978 Murazik Road Apt. 605\nLake Titus, WI 10716-0260";s:8:"postCode";s:10:"43855-0734";s:6:"street";s:29:"939 Annamae Village Suite 373";s:8:"building";s:3:"178";s:9:"apartment";s:2:"36";s:7:"comment";s:17:"Hollis Schowalter";s:8:"isActive";s:3:"yes";}	Unknown
403	create	2024-01-15 10:00:00	26	App\\Entity\\Address	1705312800	a:10:{s:2:"id";s:2:"26";s:4:"city";s:14:"West Adelaland";s:6:"region";s:51:"7638 Enrique Gateway\nNorth Lexishire, FL 54189-0233";s:8:"district";s:54:"8548 Von Views Suite 546\nLake Rooseveltville, CT 55489";s:8:"postCode";s:10:"34149-0115";s:6:"street";s:22:"51442 Bartoletti Trail";s:8:"building";s:2:"87";s:9:"apartment";s:2:"65";s:7:"comment";s:17:"Alexzander Nienow";s:8:"isActive";s:3:"yes";}	Unknown
404	create	2024-01-15 10:00:00	27	App\\Entity\\Address	1705312800	a:10:{s:2:"id";s:2:"27";s:4:"city";s:12:"Port Earlene";s:6:"region";s:52:"84026 Linnie Burg Suite 078\nWest Eric, CA 61546-6839";s:8:"district";s:42:"497 Tianna Ridge\nNorth Lorimouth, TN 12879";s:8:"postCode";s:10:"31617-2585";s:6:"street";s:19:"699 Rohan Stravenue";s:8:"building";s:3:"100";s:9:"apartment";s:2:"64";s:7:"comment";s:12:"Green Herman";s:8:"isActive";s:3:"yes";}	Unknown
405	create	2024-01-15 10:00:00	28	App\\Entity\\Address	1705312800	a:10:{s:2:"id";s:2:"28";s:4:"city";s:13:"Halvorsontown";s:6:"region";s:43:"912 Smitham Vista Apt. 292\nKubton, ID 39924";s:8:"district";s:46:"17829 Raul Spring\nKristoferberg, MT 69549-8725";s:8:"postCode";s:5:"40537";s:6:"street";s:29:"22095 Josiah Springs Apt. 915";s:8:"building";s:3:"173";s:9:"apartment";s:2:"50";s:7:"comment";s:13:"Justina Mills";s:8:"isActive";s:3:"yes";}	Unknown
406	create	2024-01-15 10:00:00	29	App\\Entity\\Address	1705312800	a:10:{s:2:"id";s:2:"29";s:4:"city";s:16:"West Alisonshire";s:6:"region";s:43:"795 Elenora Cape\nNew Delilah, VT 47651-1450";s:8:"district";s:58:"3952 Davis Manor Suite 937\nPort Mckennafurt, WI 27605-2481";s:8:"postCode";s:5:"53516";s:6:"street";s:26:"6757 Chase Greens Apt. 247";s:8:"building";s:3:"190";s:9:"apartment";s:1:"9";s:7:"comment";s:15:"Gerry Kemmer II";s:8:"isActive";s:3:"yes";}	Unknown
407	create	2024-01-15 10:00:00	30	App\\Entity\\Address	1705312800	a:10:{s:2:"id";s:2:"30";s:4:"city";s:9:"Chasebury";s:6:"region";s:42:"4838 Langosh Tunnel\nFabiolahaven, WI 31959";s:8:"district";s:59:"826 Meredith Well Suite 998\nRosenbaumborough, MT 44622-8490";s:8:"postCode";s:5:"92155";s:6:"street";s:15:"6428 Ratke Dale";s:8:"building";s:2:"98";s:9:"apartment";s:2:"85";s:7:"comment";s:16:"Leonardo Jast II";s:8:"isActive";s:3:"yes";}	Unknown
408	create	2024-01-15 10:00:00	31	App\\Entity\\Address	1705312800	a:10:{s:2:"id";s:2:"31";s:4:"city";s:14:"Jessicaborough";s:6:"region";s:36:"36170 Kaycee Dale\nKevinton, IL 30715";s:8:"district";s:52:"4461 Lew Center Apt. 740\nSouth Crystalberg, NM 34292";s:8:"postCode";s:10:"56574-6919";s:6:"street";s:27:"5801 Hoppe Harbors Apt. 159";s:8:"building";s:3:"188";s:9:"apartment";s:2:"94";s:7:"comment";s:12:"Chance O'Kon";s:8:"isActive";s:3:"yes";}	Unknown
409	create	2024-01-15 10:00:00	32	App\\Entity\\Address	1705312800	a:10:{s:2:"id";s:2:"32";s:4:"city";s:11:"Bartonburgh";s:6:"region";s:52:"58472 Burnice Point Apt. 240\nNorth Jeramie, ID 39097";s:8:"district";s:59:"58548 Hayes Squares Suite 608\nEast Davinview, NH 01393-9948";s:8:"postCode";s:10:"65623-6509";s:6:"street";s:17:"433 Sally Islands";s:8:"building";s:3:"178";s:9:"apartment";s:2:"30";s:7:"comment";s:15:"Zachery Mueller";s:8:"isActive";s:3:"yes";}	Unknown
410	create	2024-01-15 10:00:00	33	App\\Entity\\Address	1705312800	a:10:{s:2:"id";s:2:"33";s:4:"city";s:11:"Lake Helene";s:6:"region";s:44:"865 Jenkins Causeway\nNorth Clemmie, VA 17987";s:8:"district";s:42:"370 Astrid Well\nLake Tatyanaview, NC 37608";s:8:"postCode";s:10:"00586-9417";s:6:"street";s:14:"6682 Doyle Via";s:8:"building";s:3:"127";s:9:"apartment";s:3:"193";s:7:"comment";s:20:"Mrs. Nadia Kuphal IV";s:8:"isActive";s:3:"yes";}	Unknown
411	create	2024-01-15 10:00:00	34	App\\Entity\\Address	1705312800	a:10:{s:2:"id";s:2:"34";s:4:"city";s:14:"Yasmeenborough";s:6:"region";s:62:"4708 Jakubowski Circles Suite 743\nSouth Elinore, OR 31739-1484";s:8:"district";s:56:"7443 Mallie Meadows Suite 441\nNorth Cyrusville, ME 74290";s:8:"postCode";s:5:"18477";s:6:"street";s:18:"6195 Quitzon Green";s:8:"building";s:3:"182";s:9:"apartment";s:3:"128";s:7:"comment";s:11:"Jocelyn Von";s:8:"isActive";s:3:"yes";}	Unknown
412	create	2024-01-15 10:00:00	35	App\\Entity\\Address	1705312800	a:10:{s:2:"id";s:2:"35";s:4:"city";s:11:"Jabarimouth";s:6:"region";s:53:"8724 Candido Valleys Apt. 249\nRobelton, NY 20272-2022";s:8:"district";s:49:"4058 Koch Ramp Apt. 424\nJacobifort, MD 04379-3270";s:8:"postCode";s:10:"90735-6587";s:6:"street";s:28:"209 Noel Throughway Apt. 077";s:8:"building";s:3:"183";s:9:"apartment";s:2:"10";s:7:"comment";s:21:"Dr. Sally Kuvalis DDS";s:8:"isActive";s:3:"yes";}	Unknown
413	create	2024-01-15 10:00:00	36	App\\Entity\\Address	1705312800	a:10:{s:2:"id";s:2:"36";s:4:"city";s:13:"North Carmela";s:6:"region";s:48:"58932 Wilhelm Vista\nYadiraborough, AK 20231-1768";s:8:"district";s:43:"6832 Grover Centers\nKodyview, SD 97348-6648";s:8:"postCode";s:10:"41326-1348";s:6:"street";s:29:"76371 Chelsie Vista Suite 630";s:8:"building";s:2:"72";s:9:"apartment";s:3:"138";s:7:"comment";s:15:"Dr. Gavin Borer";s:8:"isActive";s:3:"yes";}	Unknown
414	create	2024-01-15 10:00:00	37	App\\Entity\\Address	1705312800	a:10:{s:2:"id";s:2:"37";s:4:"city";s:13:"Armstrongberg";s:6:"region";s:48:"73664 Frami Manors\nEast Constantinberg, NM 43222";s:8:"district";s:48:"179 Hammes Squares\nNorth Mohammad, MS 00519-3213";s:8:"postCode";s:5:"58705";s:6:"street";s:18:"1323 Aida Mountain";s:8:"building";s:2:"37";s:9:"apartment";s:3:"160";s:7:"comment";s:21:"Ms. Zita Aufderhar IV";s:8:"isActive";s:3:"yes";}	Unknown
415	create	2024-01-15 10:00:00	38	App\\Entity\\Address	1705312800	a:10:{s:2:"id";s:2:"38";s:4:"city";s:7:"Moenton";s:6:"region";s:44:"7134 Kitty Course\nMaritzafort, NY 47951-4133";s:8:"district";s:42:"12071 Kali Tunnel\nNorth Liamview, VA 91273";s:8:"postCode";s:5:"04166";s:6:"street";s:28:"99356 Presley Pine Suite 623";s:8:"building";s:2:"54";s:9:"apartment";s:3:"171";s:7:"comment";s:14:"Arturo Douglas";s:8:"isActive";s:3:"yes";}	Unknown
416	create	2024-01-15 10:00:00	39	App\\Entity\\Address	1705312800	a:10:{s:2:"id";s:2:"39";s:4:"city";s:12:"East Brennan";s:6:"region";s:47:"38058 Hand Throughway\nPort Jalen, WV 59552-3627";s:8:"district";s:57:"9969 Corbin Prairie Suite 444\nPadbergshire, MI 72434-1654";s:8:"postCode";s:10:"30844-0216";s:6:"street";s:17:"5429 Rico Orchard";s:8:"building";s:3:"141";s:9:"apartment";s:3:"127";s:7:"comment";s:12:"Sibyl Rogahn";s:8:"isActive";s:3:"yes";}	Unknown
417	create	2024-01-15 10:00:00	40	App\\Entity\\Address	1705312800	a:10:{s:2:"id";s:2:"40";s:4:"city";s:11:"Chesterfort";s:6:"region";s:47:"3609 Alexys Forks Suite 500\nNew Adolf, GA 50947";s:8:"district";s:56:"157 Kathryn Green Suite 475\nNew Salmaland, MS 98929-5842";s:8:"postCode";s:10:"70076-6434";s:6:"street";s:13:"554 Rae Ville";s:8:"building";s:3:"164";s:9:"apartment";s:3:"199";s:7:"comment";s:16:"Millie Dickinson";s:8:"isActive";s:3:"yes";}	Unknown
418	create	2024-01-15 10:00:00	41	App\\Entity\\Address	1705312800	a:10:{s:2:"id";s:2:"41";s:4:"city";s:13:"South Letitia";s:6:"region";s:40:"3487 Upton Station\nOsbaldoland, MA 55989";s:8:"district";s:44:"5949 Johns Brooks\nZechariahchester, IN 32215";s:8:"postCode";s:10:"42126-9421";s:6:"street";s:30:"20208 Fredrick Knolls Apt. 875";s:8:"building";s:2:"90";s:9:"apartment";s:3:"108";s:7:"comment";s:14:"Aliyah Hackett";s:8:"isActive";s:3:"yes";}	Unknown
419	create	2024-01-15 10:00:00	42	App\\Entity\\Address	1705312800	a:10:{s:2:"id";s:2:"42";s:4:"city";s:17:"North Simeonmouth";s:6:"region";s:55:"949 Wintheiser Drive Apt. 023\nJodiehaven, NC 61745-5591";s:8:"district";s:39:"444 Kessler Meadows\nPort Mary, MN 00079";s:8:"postCode";s:5:"77980";s:6:"street";s:26:"4748 Otto Harbor Suite 749";s:8:"building";s:2:"48";s:9:"apartment";s:3:"162";s:7:"comment";s:14:"Ashtyn Hagenes";s:8:"isActive";s:3:"yes";}	Unknown
420	create	2024-01-15 10:00:00	43	App\\Entity\\Address	1705312800	a:10:{s:2:"id";s:2:"43";s:4:"city";s:13:"Port Gaymouth";s:6:"region";s:42:"16570 Reichert Summit\nSkilesbury, LA 31508";s:8:"district";s:43:"351 Sawayn Parkway\nHahnhaven, CT 37196-9744";s:8:"postCode";s:10:"90456-9749";s:6:"street";s:15:"1467 Hoppe Road";s:8:"building";s:3:"169";s:9:"apartment";s:1:"7";s:7:"comment";s:16:"Fabiola Gottlieb";s:8:"isActive";s:3:"yes";}	Unknown
421	create	2024-01-15 10:00:00	44	App\\Entity\\Address	1705312800	a:10:{s:2:"id";s:2:"44";s:4:"city";s:9:"Morarbury";s:6:"region";s:49:"9890 Maximus Spur Suite 518\nHammesville, CT 04871";s:8:"district";s:43:"937 Will Union\nEast Tyraport, PA 93873-5827";s:8:"postCode";s:10:"82029-0569";s:6:"street";s:26:"50316 Joan Course Apt. 487";s:8:"building";s:3:"120";s:9:"apartment";s:2:"33";s:7:"comment";s:14:"Mrs. Jana Mraz";s:8:"isActive";s:3:"yes";}	Unknown
422	create	2024-01-15 10:00:00	45	App\\Entity\\Address	1705312800	a:10:{s:2:"id";s:2:"45";s:4:"city";s:17:"Port Kennedimouth";s:6:"region";s:43:"23616 Willow Ways\nJasperfurt, VT 74977-0942";s:8:"district";s:38:"172 Irma View\nLake Ellenbury, IL 65195";s:8:"postCode";s:5:"60199";s:6:"street";s:16:"74923 Stamm Cape";s:8:"building";s:2:"28";s:9:"apartment";s:3:"140";s:7:"comment";s:20:"Dr. Arely Morissette";s:8:"isActive";s:3:"yes";}	Unknown
423	create	2024-01-15 10:00:00	46	App\\Entity\\Address	1705312800	a:10:{s:2:"id";s:2:"46";s:4:"city";s:8:"East Lue";s:6:"region";s:60:"75917 Elisabeth Turnpike Apt. 307\nJedediahton, KS 04602-1016";s:8:"district";s:48:"509 Farrell Inlet Suite 703\nMorrisstad, DE 34427";s:8:"postCode";s:10:"30637-3578";s:6:"street";s:28:"672 Mohammad Drives Apt. 140";s:8:"building";s:3:"167";s:9:"apartment";s:1:"7";s:7:"comment";s:18:"Prof. Ryder Little";s:8:"isActive";s:3:"yes";}	Unknown
424	create	2024-01-15 10:00:00	47	App\\Entity\\Address	1705312800	a:10:{s:2:"id";s:2:"47";s:4:"city";s:15:"West Cleoratown";s:6:"region";s:48:"274 Bechtelar Villages\nNew Anabel, NH 34514-0716";s:8:"district";s:49:"812 Oberbrunner Garden\nHellermouth, NJ 16605-9864";s:8:"postCode";s:5:"18059";s:6:"street";s:16:"544 Harris Ferry";s:8:"building";s:2:"47";s:9:"apartment";s:2:"46";s:7:"comment";s:16:"Jacinthe Fritsch";s:8:"isActive";s:3:"yes";}	Unknown
425	create	2024-01-15 10:00:00	48	App\\Entity\\Address	1705312800	a:10:{s:2:"id";s:2:"48";s:4:"city";s:9:"Lake Karl";s:6:"region";s:46:"651 Nikolaus Squares\nKiehnville, MD 82568-6030";s:8:"district";s:41:"45097 Vladimir Spur\nPort Astrid, KS 90201";s:8:"postCode";s:10:"72487-0179";s:6:"street";s:15:"6776 Beier Isle";s:8:"building";s:3:"126";s:9:"apartment";s:2:"50";s:7:"comment";s:11:"Emily Crist";s:8:"isActive";s:3:"yes";}	Unknown
426	create	2024-01-15 10:00:00	49	App\\Entity\\Address	1705312800	a:10:{s:2:"id";s:2:"49";s:4:"city";s:9:"Haleyside";s:6:"region";s:58:"8154 Laurie Centers Apt. 337\nVandervorttown, MN 42142-6680";s:8:"district";s:55:"79677 Cronin Turnpike Suite 573\nTremblaymouth, AR 67994";s:8:"postCode";s:5:"42729";s:6:"street";s:29:"96930 Chelsie Route Suite 201";s:8:"building";s:3:"112";s:9:"apartment";s:2:"56";s:7:"comment";s:12:"Mary Pfeffer";s:8:"isActive";s:3:"yes";}	Unknown
427	create	2024-01-15 10:00:00	50	App\\Entity\\Address	1705312800	a:10:{s:2:"id";s:2:"50";s:4:"city";s:15:"North Carolanne";s:6:"region";s:42:"358 Sporer Walk\nEnricomouth, AR 55644-1126";s:8:"district";s:53:"2022 Sigurd Extension Suite 805\nPort Yadira, DE 26597";s:8:"postCode";s:5:"94400";s:6:"street";s:28:"8794 VonRueden Ramp Apt. 328";s:8:"building";s:1:"9";s:9:"apartment";s:3:"145";s:7:"comment";s:14:"Sophia Lang MD";s:8:"isActive";s:3:"yes";}	Unknown
\.


--
-- Data for Name: label; Type: TABLE DATA; Schema: public; Owner: -
--

COPY public.label (id, name, created_at, updated_at, created_by, updated_by, is_active) FROM stdin;
\.


--
-- Data for Name: language; Type: TABLE DATA; Schema: public; Owner: -
--

COPY public.language (id, name, code, created_at, updated_at, created_by, updated_by, is_active) FROM stdin;
1	English	en	2018-07-19 20:31:09	2018-07-19 20:31:12	admin	\N	t
2	German	de	2018-07-19 20:31:09	2018-07-19 20:31:12	admin	\N	t
3	Polish	pl	2018-07-19 20:31:09	2018-07-19 20:31:12	admin	\N	t
4	Ukrainian	ua	2018-07-19 20:31:09	2018-07-19 20:31:12	admin	\N	t
5	Spanish	es	2018-07-19 20:31:09	2018-07-19 20:31:12	admin	\N	t
6	French	fr	2018-07-19 20:31:09	2018-07-19 20:31:12	admin	\N	t
7	Italian	it	2018-07-19 20:31:09	2018-07-19 20:31:12	admin	\N	t
\.


--
-- Data for Name: module; Type: TABLE DATA; Schema: public; Owner: -
--

COPY public.module (id, name, created_at, updated_at, created_by, updated_by, is_active) FROM stdin;
1	Address	2024-01-15 10:00:00	2024-01-15 10:00:00	\N	\N	t
2	Client	2024-01-15 10:00:00	2024-01-15 10:00:00	\N	\N	t
3	Contact	2024-01-15 10:00:00	2024-01-15 10:00:00	\N	\N	t
4	Contact type	2024-01-15 10:00:00	2024-01-15 10:00:00	\N	\N	t
5	Country	2024-01-15 10:00:00	2024-01-15 10:00:00	\N	\N	t
6	Document	2024-01-15 10:00:00	2024-01-15 10:00:00	\N	\N	t
7	Label	2024-01-15 10:00:00	2024-01-15 10:00:00	\N	\N	t
8	File	2024-01-15 10:00:00	2024-01-15 10:00:00	\N	\N	t
9	Group	2024-01-15 10:00:00	2024-01-15 10:00:00	\N	\N	t
10	History	2024-01-15 10:00:00	2024-01-15 10:00:00	\N	\N	t
11	Module	2024-01-15 10:00:00	2024-01-15 10:00:00	\N	\N	t
12	Project	2024-01-15 10:00:00	2024-01-15 10:00:00	\N	\N	t
13	Project status	2024-01-15 10:00:00	2024-01-15 10:00:00	\N	\N	t
14	Project type	2024-01-15 10:00:00	2024-01-15 10:00:00	\N	\N	t
15	Role	2024-01-15 10:00:00	2024-01-15 10:00:00	\N	\N	t
16	Task	2024-01-15 10:00:00	2024-01-15 10:00:00	\N	\N	t
17	Task status	2024-01-15 10:00:00	2024-01-15 10:00:00	\N	\N	t
18	User	2024-01-15 10:00:00	2024-01-15 10:00:00	\N	\N	t
19	Other	2024-01-15 10:00:00	2024-01-15 10:00:00	\N	\N	t
\.


--
-- Data for Name: project; Type: TABLE DATA; Schema: public; Owner: -
--

COPY public.project (id, client_id, status_id, type_id, name, description, created_at, updated_at, created_by, updated_by, is_active) FROM stdin;
1	1	1	2	Kamille Lemke	\N	2024-01-15 10:00:00	2024-01-15 10:00:00	\N	\N	t
2	1	1	2	Dulce Metz DDS	\N	2024-01-15 10:00:00	2024-01-15 10:00:00	\N	\N	t
3	1	1	1	Pat Lebsack MD	\N	2024-01-15 10:00:00	2024-01-15 10:00:00	\N	\N	t
4	2	2	2	Cyril Medhurst	\N	2024-01-15 10:00:00	2024-01-15 10:00:00	\N	\N	t
5	2	2	2	Weston Pfannerstill	\N	2024-01-15 10:00:00	2024-01-15 10:00:00	\N	\N	t
6	2	3	3	Dr. Odessa Thompson IV	\N	2024-01-15 10:00:00	2024-01-15 10:00:00	\N	\N	t
7	3	1	3	Prof. Jerome Gibson IV	\N	2024-01-15 10:00:00	2024-01-15 10:00:00	\N	\N	t
8	3	1	3	Dannie Bechtelar	\N	2024-01-15 10:00:00	2024-01-15 10:00:00	\N	\N	t
9	3	1	1	Prof. Jaeden Zemlak	\N	2024-01-15 10:00:00	2024-01-15 10:00:00	\N	\N	t
10	4	1	3	Kassandra Rice	\N	2024-01-15 10:00:00	2024-01-15 10:00:00	\N	\N	t
11	4	2	3	Hertha Koch Sr.	\N	2024-01-15 10:00:00	2024-01-15 10:00:00	\N	\N	t
12	4	1	1	Kenneth Kuphal	\N	2024-01-15 10:00:00	2024-01-15 10:00:00	\N	\N	t
13	5	2	3	Izabella Gleichner	\N	2024-01-15 10:00:00	2024-01-15 10:00:00	\N	\N	t
14	5	2	2	Rudolph Romaguera	\N	2024-01-15 10:00:00	2024-01-15 10:00:00	\N	\N	t
15	5	3	1	Mr. Domenico Gleichner PhD	\N	2024-01-15 10:00:00	2024-01-15 10:00:00	\N	\N	t
16	6	3	3	Laney Kuhlman II	\N	2024-01-15 10:00:00	2024-01-15 10:00:00	\N	\N	t
17	6	1	2	Sigrid Jenkins	\N	2024-01-15 10:00:00	2024-01-15 10:00:00	\N	\N	t
18	6	2	2	Elroy Hamill	\N	2024-01-15 10:00:00	2024-01-15 10:00:00	\N	\N	t
19	7	2	1	Noemi Torphy	\N	2024-01-15 10:00:00	2024-01-15 10:00:00	\N	\N	t
20	7	3	2	Mrs. Alice Becker	\N	2024-01-15 10:00:00	2024-01-15 10:00:00	\N	\N	t
21	7	1	2	Dr. Kyle Hammes	\N	2024-01-15 10:00:00	2024-01-15 10:00:00	\N	\N	t
22	8	2	2	Jayme Stamm Sr.	\N	2024-01-15 10:00:00	2024-01-15 10:00:00	\N	\N	t
23	8	3	1	Caterina Barton III	\N	2024-01-15 10:00:00	2024-01-15 10:00:00	\N	\N	t
24	8	1	3	Emmie Grant	\N	2024-01-15 10:00:00	2024-01-15 10:00:00	\N	\N	t
25	9	2	2	Dr. Lamar Stehr II	\N	2024-01-15 10:00:00	2024-01-15 10:00:00	\N	\N	t
26	9	3	3	Kellie Dickinson	\N	2024-01-15 10:00:00	2024-01-15 10:00:00	\N	\N	t
27	9	3	3	Mrs. Halie Powlowski	\N	2024-01-15 10:00:00	2024-01-15 10:00:00	\N	\N	t
28	10	2	1	Dr. Donavon Goyette	\N	2024-01-15 10:00:00	2024-01-15 10:00:00	\N	\N	t
29	10	3	1	Harvey Braun	\N	2024-01-15 10:00:00	2024-01-15 10:00:00	\N	\N	t
30	10	3	2	Mr. Conor Ferry PhD	\N	2024-01-15 10:00:00	2024-01-15 10:00:00	\N	\N	t
\.


--
-- Data for Name: project_document; Type: TABLE DATA; Schema: public; Owner: -
--

COPY public.project_document (project_id, document_id) FROM stdin;
\.


--
-- Data for Name: project_status; Type: TABLE DATA; Schema: public; Owner: -
--

COPY public.project_status (id, name, created_at, updated_at, created_by, updated_by, is_active) FROM stdin;
1	Open	2018-06-17 10:46:22	2018-06-17 10:46:22	admin	admin	t
2	In Progress	2018-06-17 09:17:39	2018-06-17 09:17:39	\N	\N	t
3	Closed	2018-06-17 10:26:45	2018-06-17 10:27:48	\N	\N	t
\.


--
-- Data for Name: project_type; Type: TABLE DATA; Schema: public; Owner: -
--

COPY public.project_type (id, name, created_at, updated_at, created_by, updated_by, is_active) FROM stdin;
1	Internal	2018-07-19 20:31:09	2018-07-19 20:31:12	admin	\N	t
2	External	2018-07-19 20:31:09	2018-07-19 20:31:12	admin	\N	t
3	Other	2018-07-19 20:31:09	2018-07-19 20:31:12	admin	\N	t
\.


--
-- Data for Name: refresh_tokens; Type: TABLE DATA; Schema: public; Owner: -
--

COPY public.refresh_tokens (id, refresh_token, username, valid) FROM stdin;
\.


--
-- Data for Name: role; Type: TABLE DATA; Schema: public; Owner: -
--

COPY public.role (id, module_id, name, role, created_at, updated_at, created_by, updated_by, is_active) FROM stdin;
1	1	List	ROLE_ADDRESS_LIST	2024-01-15 10:00:00	2024-01-15 10:00:00	\N	\N	t
2	1	Create	ROLE_ADDRESS_CREATE	2024-01-15 10:00:00	2024-01-15 10:00:00	\N	\N	t
3	1	Show	ROLE_ADDRESS_SHOW	2024-01-15 10:00:00	2024-01-15 10:00:00	\N	\N	t
4	1	Update	ROLE_ADDRESS_UPDATE	2024-01-15 10:00:00	2024-01-15 10:00:00	\N	\N	t
5	1	Delete	ROLE_ADDRESS_DELETE	2024-01-15 10:00:00	2024-01-15 10:00:00	\N	\N	t
6	2	List	ROLE_CLIENT_LIST	2024-01-15 10:00:00	2024-01-15 10:00:00	\N	\N	t
7	2	Create	ROLE_CLIENT_CREATE	2024-01-15 10:00:00	2024-01-15 10:00:00	\N	\N	t
8	2	Show	ROLE_CLIENT_SHOW	2024-01-15 10:00:00	2024-01-15 10:00:00	\N	\N	t
9	2	Update	ROLE_CLIENT_UPDATE	2024-01-15 10:00:00	2024-01-15 10:00:00	\N	\N	t
10	2	Delete	ROLE_CLIENT_DELETE	2024-01-15 10:00:00	2024-01-15 10:00:00	\N	\N	t
11	3	List	ROLE_CONTACT_LIST	2024-01-15 10:00:00	2024-01-15 10:00:00	\N	\N	t
12	3	Create	ROLE_CONTACT_CREATE	2024-01-15 10:00:00	2024-01-15 10:00:00	\N	\N	t
13	3	Show	ROLE_CONTACT_SHOW	2024-01-15 10:00:00	2024-01-15 10:00:00	\N	\N	t
14	3	Update	ROLE_CONTACT_UPDATE	2024-01-15 10:00:00	2024-01-15 10:00:00	\N	\N	t
15	3	Delete	ROLE_CONTACT_DELETE	2024-01-15 10:00:00	2024-01-15 10:00:00	\N	\N	t
16	4	List	ROLE_CONTACT_TYPE_LIST	2024-01-15 10:00:00	2024-01-15 10:00:00	\N	\N	t
17	4	Create	ROLE_CONTACT_TYPE_CREATE	2024-01-15 10:00:00	2024-01-15 10:00:00	\N	\N	t
18	4	Show	ROLE_CONTACT_TYPE_SHOW	2024-01-15 10:00:00	2024-01-15 10:00:00	\N	\N	t
19	4	Update	ROLE_CONTACT_TYPE_UPDATE	2024-01-15 10:00:00	2024-01-15 10:00:00	\N	\N	t
20	4	Delete	ROLE_CONTACT_TYPE_DELETE	2024-01-15 10:00:00	2024-01-15 10:00:00	\N	\N	t
21	5	List	ROLE_COUNTRY_LIST	2024-01-15 10:00:00	2024-01-15 10:00:00	\N	\N	t
22	5	Create	ROLE_COUNTRY_CREATE	2024-01-15 10:00:00	2024-01-15 10:00:00	\N	\N	t
23	5	Show	ROLE_COUNTRY_SHOW	2024-01-15 10:00:00	2024-01-15 10:00:00	\N	\N	t
24	5	Update	ROLE_COUNTRY_UPDATE	2024-01-15 10:00:00	2024-01-15 10:00:00	\N	\N	t
25	5	Delete	ROLE_COUNTRY_DELETE	2024-01-15 10:00:00	2024-01-15 10:00:00	\N	\N	t
26	6	List	ROLE_DOCUMENT_LIST	2024-01-15 10:00:00	2024-01-15 10:00:00	\N	\N	t
27	6	Create	ROLE_DOCUMENT_CREATE	2024-01-15 10:00:00	2024-01-15 10:00:00	\N	\N	t
28	6	Show	ROLE_DOCUMENT_SHOW	2024-01-15 10:00:00	2024-01-15 10:00:00	\N	\N	t
29	6	Update	ROLE_DOCUMENT_UPDATE	2024-01-15 10:00:00	2024-01-15 10:00:00	\N	\N	t
30	6	Delete	ROLE_DOCUMENT_DELETE	2024-01-15 10:00:00	2024-01-15 10:00:00	\N	\N	t
31	7	List	ROLE_LABEL_LIST	2024-01-15 10:00:00	2024-01-15 10:00:00	\N	\N	t
32	7	Create	ROLE_LABEL_CREATE	2024-01-15 10:00:00	2024-01-15 10:00:00	\N	\N	t
33	7	Show	ROLE_LABEL_SHOW	2024-01-15 10:00:00	2024-01-15 10:00:00	\N	\N	t
34	7	Update	ROLE_LABEL_UPDATE	2024-01-15 10:00:00	2024-01-15 10:00:00	\N	\N	t
35	7	Delete	ROLE_LABEL_DELETE	2024-01-15 10:00:00	2024-01-15 10:00:00	\N	\N	t
36	8	List	ROLE_FILE_LIST	2024-01-15 10:00:00	2024-01-15 10:00:00	\N	\N	t
37	8	Create	ROLE_FILE_CREATE	2024-01-15 10:00:00	2024-01-15 10:00:00	\N	\N	t
38	8	Show	ROLE_FILE_SHOW	2024-01-15 10:00:00	2024-01-15 10:00:00	\N	\N	t
39	8	Update	ROLE_FILE_UPDATE	2024-01-15 10:00:00	2024-01-15 10:00:00	\N	\N	t
40	8	Delete	ROLE_FILE_DELETE	2024-01-15 10:00:00	2024-01-15 10:00:00	\N	\N	t
41	8	Download	ROLE_FILE_DOWNLOAD	2024-01-15 10:00:00	2024-01-15 10:00:00	\N	\N	t
42	9	List	ROLE_GROUP_LIST	2024-01-15 10:00:00	2024-01-15 10:00:00	\N	\N	t
43	9	Create	ROLE_GROUP_CREATE	2024-01-15 10:00:00	2024-01-15 10:00:00	\N	\N	t
44	9	Show	ROLE_GROUP_SHOW	2024-01-15 10:00:00	2024-01-15 10:00:00	\N	\N	t
45	9	Update	ROLE_GROUP_UPDATE	2024-01-15 10:00:00	2024-01-15 10:00:00	\N	\N	t
46	9	Delete	ROLE_GROUP_DELETE	2024-01-15 10:00:00	2024-01-15 10:00:00	\N	\N	t
47	10	List	ROLE_HISTORY_LIST	2024-01-15 10:00:00	2024-01-15 10:00:00	\N	\N	t
48	11	List	ROLE_MODULE_LIST	2024-01-15 10:00:00	2024-01-15 10:00:00	\N	\N	t
49	11	Create	ROLE_MODULE_CREATE	2024-01-15 10:00:00	2024-01-15 10:00:00	\N	\N	t
50	11	Show	ROLE_MODULE_SHOW	2024-01-15 10:00:00	2024-01-15 10:00:00	\N	\N	t
51	11	Update	ROLE_MODULE_UPDATE	2024-01-15 10:00:00	2024-01-15 10:00:00	\N	\N	t
52	11	Delete	ROLE_MODULE_DELETE	2024-01-15 10:00:00	2024-01-15 10:00:00	\N	\N	t
53	12	List	ROLE_PROJECT_LIST	2024-01-15 10:00:00	2024-01-15 10:00:00	\N	\N	t
54	12	Create	ROLE_PROJECT_CREATE	2024-01-15 10:00:00	2024-01-15 10:00:00	\N	\N	t
55	12	Show	ROLE_PROJECT_SHOW	2024-01-15 10:00:00	2024-01-15 10:00:00	\N	\N	t
56	12	Update	ROLE_PROJECT_UPDATE	2024-01-15 10:00:00	2024-01-15 10:00:00	\N	\N	t
57	12	Delete	ROLE_PROJECT_DELETE	2024-01-15 10:00:00	2024-01-15 10:00:00	\N	\N	t
58	13	List	ROLE_PROJECT_STATUS_LIST	2024-01-15 10:00:00	2024-01-15 10:00:00	\N	\N	t
59	13	Create	ROLE_PROJECT_STATUS_CREATE	2024-01-15 10:00:00	2024-01-15 10:00:00	\N	\N	t
60	13	Show	ROLE_PROJECT_STATUS_SHOW	2024-01-15 10:00:00	2024-01-15 10:00:00	\N	\N	t
61	13	Update	ROLE_PROJECT_STATUS_UPDATE	2024-01-15 10:00:00	2024-01-15 10:00:00	\N	\N	t
62	13	Delete	ROLE_PROJECT_STATUS_DELETE	2024-01-15 10:00:00	2024-01-15 10:00:00	\N	\N	t
63	14	List	ROLE_PROJECT_TYPE_LIST	2024-01-15 10:00:00	2024-01-15 10:00:00	\N	\N	t
64	14	Create	ROLE_PROJECT_TYPE_CREATE	2024-01-15 10:00:00	2024-01-15 10:00:00	\N	\N	t
65	14	Show	ROLE_PROJECT_TYPE_SHOW	2024-01-15 10:00:00	2024-01-15 10:00:00	\N	\N	t
66	14	Update	ROLE_PROJECT_TYPE_UPDATE	2024-01-15 10:00:00	2024-01-15 10:00:00	\N	\N	t
67	14	Delete	ROLE_PROJECT_TYPE_DELETE	2024-01-15 10:00:00	2024-01-15 10:00:00	\N	\N	t
68	15	List	ROLE_ROLE_LIST	2024-01-15 10:00:00	2024-01-15 10:00:00	\N	\N	t
69	15	Create	ROLE_ROLE_CREATE	2024-01-15 10:00:00	2024-01-15 10:00:00	\N	\N	t
70	15	Show	ROLE_ROLE_SHOW	2024-01-15 10:00:00	2024-01-15 10:00:00	\N	\N	t
71	15	Update	ROLE_ROLE_UPDATE	2024-01-15 10:00:00	2024-01-15 10:00:00	\N	\N	t
72	15	Delete	ROLE_ROLE_DELETE	2024-01-15 10:00:00	2024-01-15 10:00:00	\N	\N	t
73	16	List	ROLE_TASK_LIST	2024-01-15 10:00:00	2024-01-15 10:00:00	\N	\N	t
74	16	Create	ROLE_TASK_CREATE	2024-01-15 10:00:00	2024-01-15 10:00:00	\N	\N	t
75	16	Show	ROLE_TASK_SHOW	2024-01-15 10:00:00	2024-01-15 10:00:00	\N	\N	t
76	16	Update	ROLE_TASK_UPDATE	2024-01-15 10:00:00	2024-01-15 10:00:00	\N	\N	t
77	16	Delete	ROLE_TASK_DELETE	2024-01-15 10:00:00	2024-01-15 10:00:00	\N	\N	t
78	16	Deadline	ROLE_TASK_DEADLINE	2024-01-15 10:00:00	2024-01-15 10:00:00	\N	\N	t
79	17	List	ROLE_TASK_STATUS_LIST	2024-01-15 10:00:00	2024-01-15 10:00:00	\N	\N	t
80	17	Create	ROLE_TASK_STATUS_CREATE	2024-01-15 10:00:00	2024-01-15 10:00:00	\N	\N	t
81	17	Show	ROLE_TASK_STATUS_SHOW	2024-01-15 10:00:00	2024-01-15 10:00:00	\N	\N	t
82	17	Update	ROLE_TASK_STATUS_UPDATE	2024-01-15 10:00:00	2024-01-15 10:00:00	\N	\N	t
83	17	Delete	ROLE_TASK_STATUS_DELETE	2024-01-15 10:00:00	2024-01-15 10:00:00	\N	\N	t
84	18	List	ROLE_USER_LIST	2024-01-15 10:00:00	2024-01-15 10:00:00	\N	\N	t
85	18	Create	ROLE_USER_CREATE	2024-01-15 10:00:00	2024-01-15 10:00:00	\N	\N	t
86	18	Show	ROLE_USER_SHOW	2024-01-15 10:00:00	2024-01-15 10:00:00	\N	\N	t
87	18	Update	ROLE_USER_UPDATE	2024-01-15 10:00:00	2024-01-15 10:00:00	\N	\N	t
88	18	Delete	ROLE_USER_DELETE	2024-01-15 10:00:00	2024-01-15 10:00:00	\N	\N	t
89	18	Dashboard	ROLE_USER_DASHBOARD	2024-01-15 10:00:00	2024-01-15 10:00:00	\N	\N	t
90	19	Search	ROLE_OTHER_SEARCH	2024-01-15 10:00:00	2024-01-15 10:00:00	\N	\N	t
91	19	Calendar	ROLE_OTHER_CALENDAR	2024-01-15 10:00:00	2024-01-15 10:00:00	\N	\N	t
\.


--
-- Data for Name: task; Type: TABLE DATA; Schema: public; Owner: -
--

COPY public.task (id, project_id, assignee_id, status_id, name, description, deadline, time_estimated, time_spent, google_event_id, created_at, updated_at, created_by, updated_by, is_active) FROM stdin;
1	1	1	3	Prof. Malachi Schaden Jr.	\N	2024-01-24	1560	1560	\N	2024-01-15 10:00:00	2024-01-15 10:00:00	\N	\N	t
2	1	1	2	Talia Renner	\N	2024-01-10	1440	1320	\N	2024-01-15 10:00:00	2024-01-15 10:00:00	\N	\N	t
3	1	1	1	Camren Langworth	\N	2024-01-28	1440	1800	\N	2024-01-15 10:00:00	2024-01-15 10:00:00	\N	\N	t
4	2	1	2	Maudie Terry PhD	\N	2024-01-09	1800	1200	\N	2024-01-15 10:00:00	2024-01-15 10:00:00	\N	\N	t
5	2	1	1	Bartholome Wiegand	\N	2024-01-30	1440	1620	\N	2024-01-15 10:00:00	2024-01-15 10:00:00	\N	\N	t
6	2	1	2	Dr. Jordon Raynor	\N	2024-01-07	1080	1380	\N	2024-01-15 10:00:00	2024-01-15 10:00:00	\N	\N	t
7	3	1	3	Dr. Myron Hyatt DVM	\N	2024-01-29	1200	1440	\N	2024-01-15 10:00:00	2024-01-15 10:00:00	\N	\N	t
8	3	1	3	Ms. Tanya Beer	\N	2024-02-11	1680	1680	\N	2024-01-15 10:00:00	2024-01-15 10:00:00	\N	\N	t
9	3	1	3	Ms. Karianne Metz	\N	2024-01-26	1260	960	\N	2024-01-15 10:00:00	2024-01-15 10:00:00	\N	\N	t
10	4	1	1	Eddie Kreiger	\N	2024-01-25	1080	1560	\N	2024-01-15 10:00:00	2024-01-15 10:00:00	\N	\N	t
11	4	1	3	Brenda Jaskolski	\N	2023-12-25	1440	1740	\N	2024-01-15 10:00:00	2024-01-15 10:00:00	\N	\N	t
12	4	1	3	Kasey Upton	\N	2024-02-10	1080	1560	\N	2024-01-15 10:00:00	2024-01-15 10:00:00	\N	\N	t
13	5	1	2	Thalia Halvorson	\N	2023-12-18	1260	1800	\N	2024-01-15 10:00:00	2024-01-15 10:00:00	\N	\N	t
14	5	1	3	Josue Purdy	\N	2024-01-23	1500	1440	\N	2024-01-15 10:00:00	2024-01-15 10:00:00	\N	\N	t
15	5	1	2	Gilda Howe II	\N	2024-01-31	900	1140	\N	2024-01-15 10:00:00	2024-01-15 10:00:00	\N	\N	t
16	6	1	1	Lenore Parisian	\N	2023-12-24	1620	900	\N	2024-01-15 10:00:00	2024-01-15 10:00:00	\N	\N	t
17	6	1	1	Constance Hand	\N	2024-01-20	1140	1800	\N	2024-01-15 10:00:00	2024-01-15 10:00:00	\N	\N	t
18	6	1	2	Wyman Connelly	\N	2024-01-04	1800	1560	\N	2024-01-15 10:00:00	2024-01-15 10:00:00	\N	\N	t
19	7	1	2	Mitchel Schinner	\N	2024-02-06	1440	960	\N	2024-01-15 10:00:00	2024-01-15 10:00:00	\N	\N	t
20	7	1	1	Dr. Braxton Ebert III	\N	2024-01-03	1200	1080	\N	2024-01-15 10:00:00	2024-01-15 10:00:00	\N	\N	t
21	7	1	2	Porter Kreiger	\N	2023-12-26	1200	1380	\N	2024-01-15 10:00:00	2024-01-15 10:00:00	\N	\N	t
22	8	1	3	Rudolph Baumbach Jr.	\N	2024-02-05	1620	1080	\N	2024-01-15 10:00:00	2024-01-15 10:00:00	\N	\N	t
23	8	1	3	Ms. Aniyah Torphy	\N	2024-01-22	1560	1740	\N	2024-01-15 10:00:00	2024-01-15 10:00:00	\N	\N	t
24	8	1	3	Eriberto Zulauf II	\N	2024-01-28	1080	1800	\N	2024-01-15 10:00:00	2024-01-15 10:00:00	\N	\N	t
25	9	1	1	Mrs. Viola Haag II	\N	2024-01-19	1380	1080	\N	2024-01-15 10:00:00	2024-01-15 10:00:00	\N	\N	t
26	9	1	3	Mrs. Kiana Kassulke	\N	2024-01-24	1020	1560	\N	2024-01-15 10:00:00	2024-01-15 10:00:00	\N	\N	t
27	9	1	1	Jerrod Upton	\N	2024-01-02	1200	1320	\N	2024-01-15 10:00:00	2024-01-15 10:00:00	\N	\N	t
28	10	1	1	Novella Schuster	\N	2024-01-05	1080	1200	\N	2024-01-15 10:00:00	2024-01-15 10:00:00	\N	\N	t
29	10	1	1	Dolores Muller	\N	2024-02-01	1560	1440	\N	2024-01-15 10:00:00	2024-01-15 10:00:00	\N	\N	t
30	10	1	1	Ms. Ova Ullrich Sr.	\N	2024-01-07	1200	900	\N	2024-01-15 10:00:00	2024-01-15 10:00:00	\N	\N	t
31	11	1	1	Edison O'Reilly Sr.	\N	2024-01-31	900	1500	\N	2024-01-15 10:00:00	2024-01-15 10:00:00	\N	\N	t
32	11	1	2	Gilda Hegmann	\N	2024-01-19	1560	1080	\N	2024-01-15 10:00:00	2024-01-15 10:00:00	\N	\N	t
33	11	1	2	Lou Farrell	\N	2024-01-05	1200	900	\N	2024-01-15 10:00:00	2024-01-15 10:00:00	\N	\N	t
34	12	1	1	Dorian Kihn V	\N	2024-01-26	1800	1620	\N	2024-01-15 10:00:00	2024-01-15 10:00:00	\N	\N	t
35	12	1	2	Domenico Conroy	\N	2024-01-19	1020	1380	\N	2024-01-15 10:00:00	2024-01-15 10:00:00	\N	\N	t
36	12	1	1	Rey Rippin	\N	2023-12-25	1440	1320	\N	2024-01-15 10:00:00	2024-01-15 10:00:00	\N	\N	t
37	13	1	3	Mr. Johan Friesen	\N	2024-01-09	1320	1320	\N	2024-01-15 10:00:00	2024-01-15 10:00:00	\N	\N	t
38	13	1	2	Prof. Reece Gutkowski	\N	2024-01-21	1500	1560	\N	2024-01-15 10:00:00	2024-01-15 10:00:00	\N	\N	t
39	13	1	3	Prof. Edd Mills Sr.	\N	2023-12-16	1320	1260	\N	2024-01-15 10:00:00	2024-01-15 10:00:00	\N	\N	t
40	14	1	1	Mrs. Maybell Aufderhar	\N	2024-01-12	1380	1560	\N	2024-01-15 10:00:00	2024-01-15 10:00:00	\N	\N	t
41	14	1	3	Elena Gusikowski	\N	2024-02-01	1560	1740	\N	2024-01-15 10:00:00	2024-01-15 10:00:00	\N	\N	t
42	14	1	3	Mr. Cleve Sanford	\N	2023-12-30	1440	1680	\N	2024-01-15 10:00:00	2024-01-15 10:00:00	\N	\N	t
43	15	1	2	Prof. Noah Macejkovic DVM	\N	2024-01-06	1200	1260	\N	2024-01-15 10:00:00	2024-01-15 10:00:00	\N	\N	t
44	15	1	2	Ms. Annie Quitzon	\N	2024-01-14	1440	900	\N	2024-01-15 10:00:00	2024-01-15 10:00:00	\N	\N	t
45	15	1	2	Mrs. Gregoria Rodriguez Jr.	\N	2024-02-07	1560	1260	\N	2024-01-15 10:00:00	2024-01-15 10:00:00	\N	\N	t
46	16	1	2	Marquise McClure DDS	\N	2024-02-03	1020	1620	\N	2024-01-15 10:00:00	2024-01-15 10:00:00	\N	\N	t
47	16	1	3	Tess Lockman	\N	2024-02-03	1380	1500	\N	2024-01-15 10:00:00	2024-01-15 10:00:00	\N	\N	t
48	16	1	1	Madie Zulauf	\N	2024-01-27	900	1140	\N	2024-01-15 10:00:00	2024-01-15 10:00:00	\N	\N	t
49	17	1	3	Bette Lesch	\N	2023-12-18	1380	1200	\N	2024-01-15 10:00:00	2024-01-15 10:00:00	\N	\N	t
50	17	1	1	Madeline Deckow	\N	2024-02-09	1380	1500	\N	2024-01-15 10:00:00	2024-01-15 10:00:00	\N	\N	t
51	17	1	3	Asia Daniel	\N	2024-01-27	1800	1440	\N	2024-01-15 10:00:00	2024-01-15 10:00:00	\N	\N	t
52	18	1	3	Rosalee Maggio	\N	2024-02-01	1200	1620	\N	2024-01-15 10:00:00	2024-01-15 10:00:00	\N	\N	t
53	18	1	2	Rhea Williamson	\N	2023-12-28	1140	1800	\N	2024-01-15 10:00:00	2024-01-15 10:00:00	\N	\N	t
54	18	1	3	Mrs. Michelle Considine	\N	2024-02-10	960	1800	\N	2024-01-15 10:00:00	2024-01-15 10:00:00	\N	\N	t
55	19	1	1	Mabelle Schroeder	\N	2023-12-24	1080	1140	\N	2024-01-15 10:00:00	2024-01-15 10:00:00	\N	\N	t
56	19	1	1	Darlene Bergstrom	\N	2024-02-02	1620	1800	\N	2024-01-15 10:00:00	2024-01-15 10:00:00	\N	\N	t
57	19	1	2	Faustino Lindgren III	\N	2024-01-06	1500	1800	\N	2024-01-15 10:00:00	2024-01-15 10:00:00	\N	\N	t
58	20	1	3	Braden Hirthe	\N	2024-02-04	1620	1440	\N	2024-01-15 10:00:00	2024-01-15 10:00:00	\N	\N	t
59	20	1	2	Kavon Carroll III	\N	2024-01-05	1800	1260	\N	2024-01-15 10:00:00	2024-01-15 10:00:00	\N	\N	t
60	20	1	2	Devante Cremin	\N	2024-01-06	1140	1380	\N	2024-01-15 10:00:00	2024-01-15 10:00:00	\N	\N	t
61	21	1	2	Easton Streich	\N	2023-12-19	960	1140	\N	2024-01-15 10:00:00	2024-01-15 10:00:00	\N	\N	t
62	21	1	2	Jaime Kshlerin	\N	2024-02-08	960	1800	\N	2024-01-15 10:00:00	2024-01-15 10:00:00	\N	\N	t
63	21	1	3	Prof. Estelle Wolff V	\N	2024-01-13	1620	1740	\N	2024-01-15 10:00:00	2024-01-15 10:00:00	\N	\N	t
64	22	1	1	Prof. Filiberto Will V	\N	2024-01-27	1020	1440	\N	2024-01-15 10:00:00	2024-01-15 10:00:00	\N	\N	t
65	22	1	1	Althea Hayes	\N	2024-01-02	960	1020	\N	2024-01-15 10:00:00	2024-01-15 10:00:00	\N	\N	t
66	22	1	2	Dora Moen	\N	2023-12-23	1080	1140	\N	2024-01-15 10:00:00	2024-01-15 10:00:00	\N	\N	t
67	23	1	1	Dr. Oren Shields II	\N	2023-12-24	1560	1020	\N	2024-01-15 10:00:00	2024-01-15 10:00:00	\N	\N	t
68	23	1	1	Prof. Furman Trantow	\N	2023-12-30	1260	1800	\N	2024-01-15 10:00:00	2024-01-15 10:00:00	\N	\N	t
69	23	1	1	Dr. Jasmin Bayer PhD	\N	2024-01-05	1080	1020	\N	2024-01-15 10:00:00	2024-01-15 10:00:00	\N	\N	t
70	24	1	1	Bonita Schmitt	\N	2023-12-18	1260	1800	\N	2024-01-15 10:00:00	2024-01-15 10:00:00	\N	\N	t
71	24	1	2	Lexi Dickinson	\N	2023-12-28	1200	960	\N	2024-01-15 10:00:00	2024-01-15 10:00:00	\N	\N	t
72	24	1	2	Mr. Brain Sipes	\N	2023-12-23	1200	1200	\N	2024-01-15 10:00:00	2024-01-15 10:00:00	\N	\N	t
73	25	1	3	Keara Pagac	\N	2024-01-17	1620	1620	\N	2024-01-15 10:00:00	2024-01-15 10:00:00	\N	\N	t
74	25	1	3	Charles Little	\N	2024-01-02	960	1800	\N	2024-01-15 10:00:00	2024-01-15 10:00:00	\N	\N	t
75	25	1	3	Minerva Bogisich	\N	2023-12-23	1500	1680	\N	2024-01-15 10:00:00	2024-01-15 10:00:00	\N	\N	t
76	26	1	1	Alice Koepp	\N	2024-01-14	1740	1380	\N	2024-01-15 10:00:00	2024-01-15 10:00:00	\N	\N	t
77	26	1	3	Dr. Zachery Quigley	\N	2024-01-22	1380	900	\N	2024-01-15 10:00:00	2024-01-15 10:00:00	\N	\N	t
78	26	1	3	Gerhard Wiegand	\N	2024-01-08	1380	1620	\N	2024-01-15 10:00:00	2024-01-15 10:00:00	\N	\N	t
79	27	1	1	Ransom Feil	\N	2024-02-12	1380	1740	\N	2024-01-15 10:00:00	2024-01-15 10:00:00	\N	\N	t
80	27	1	2	Olaf Bechtelar	\N	2023-12-22	1560	1140	\N	2024-01-15 10:00:00	2024-01-15 10:00:00	\N	\N	t
81	27	1	3	Miss Marlen Cassin	\N	2024-01-05	1080	900	\N	2024-01-15 10:00:00	2024-01-15 10:00:00	\N	\N	t
82	28	1	2	Tyrell Crist	\N	2024-01-10	1380	1560	\N	2024-01-15 10:00:00	2024-01-15 10:00:00	\N	\N	t
83	28	1	1	Mr. Bart Grady Sr.	\N	2024-01-03	1800	1620	\N	2024-01-15 10:00:00	2024-01-15 10:00:00	\N	\N	t
84	28	1	1	Wilton Daugherty	\N	2024-01-01	1020	1680	\N	2024-01-15 10:00:00	2024-01-15 10:00:00	\N	\N	t
85	29	1	3	Dr. Shemar Runolfsson I	\N	2024-01-12	1500	1320	\N	2024-01-15 10:00:00	2024-01-15 10:00:00	\N	\N	t
86	29	1	3	Arielle Russel	\N	2024-01-17	1080	1560	\N	2024-01-15 10:00:00	2024-01-15 10:00:00	\N	\N	t
87	29	1	2	Genoveva Cruickshank	\N	2024-01-29	1680	1020	\N	2024-01-15 10:00:00	2024-01-15 10:00:00	\N	\N	t
88	30	1	3	Mrs. Beaulah Daugherty MD	\N	2023-12-26	900	1740	\N	2024-01-15 10:00:00	2024-01-15 10:00:00	\N	\N	t
89	30	1	1	Reece Block DVM	\N	2023-12-30	900	1080	\N	2024-01-15 10:00:00	2024-01-15 10:00:00	\N	\N	t
90	30	1	1	Amanda Ferry	\N	2024-01-11	1740	900	\N	2024-01-15 10:00:00	2024-01-15 10:00:00	\N	\N	t
\.


--
-- Data for Name: task_status; Type: TABLE DATA; Schema: public; Owner: -
--

COPY public.task_status (id, name, created_at, updated_at, created_by, updated_by, is_active) FROM stdin;
1	To do	2018-06-17 09:06:06	2018-06-17 09:06:06	admin	admin	t
2	In progress	2018-06-17 09:03:09	2018-06-17 09:03:09	admin	admin	t
3	Done	2018-06-17 09:02:45	2018-06-17 09:02:45	admin	admin	t
\.


--
-- Data for Name: user; Type: TABLE DATA; Schema: public; Owner: -
--

COPY public."user" (id, language_id, username, password, name, email, is_google_sync_enabled, google_access_token, google_calendars, google_calendar_id, created_at, updated_at, created_by, updated_by, is_active) FROM stdin;
1	1	demo	$2y$13$OSbC5Dr/KrkIz5YO0SKIreOp9ShUSips8dGYrerLbecNomga9AiNS	Roxanne Doyle	demo	f	\N	\N	\N	2024-01-15 10:00:00	2024-01-15 10:00:00	\N	\N	t
\.


--
-- Data for Name: user_group; Type: TABLE DATA; Schema: public; Owner: -
--

COPY public.user_group (user_id, group_id) FROM stdin;
1	1
\.


--
-- Name: address_id_seq; Type: SEQUENCE SET; Schema: public; Owner: -
--

SELECT pg_catalog.setval('public.address_id_seq', 50, true);


--
-- Name: client_id_seq; Type: SEQUENCE SET; Schema: public; Owner: -
--

SELECT pg_catalog.setval('public.client_id_seq', 10, true);


--
-- Name: contact_id_seq; Type: SEQUENCE SET; Schema: public; Owner: -
--

SELECT pg_catalog.setval('public.contact_id_seq', 20, true);


--
-- Name: contact_type_id_seq; Type: SEQUENCE SET; Schema: public; Owner: -
--

SELECT pg_catalog.setval('public.contact_type_id_seq', 5, true);


--
-- Name: country_id_seq; Type: SEQUENCE SET; Schema: public; Owner: -
--

SELECT pg_catalog.setval('public.country_id_seq', 5, true);


--
-- Name: document_id_seq; Type: SEQUENCE SET; Schema: public; Owner: -
--

SELECT pg_catalog.setval('public.document_id_seq', 90, true);


--
-- Name: file_id_seq; Type: SEQUENCE SET; Schema: public; Owner: -
--

SELECT pg_catalog.setval('public.file_id_seq', 20, true);


--
-- Name: group_id_seq; Type: SEQUENCE SET; Schema: public; Owner: -
--

SELECT pg_catalog.setval('public.group_id_seq', 1, true);


--
-- Name: history_id_seq; Type: SEQUENCE SET; Schema: public; Owner: -
--

SELECT pg_catalog.setval('public.history_id_seq', 427, true);


--
-- Name: label_id_seq; Type: SEQUENCE SET; Schema: public; Owner: -
--

SELECT pg_catalog.setval('public.label_id_seq', 1, false);


--
-- Name: language_id_seq; Type: SEQUENCE SET; Schema: public; Owner: -
--

SELECT pg_catalog.setval('public.language_id_seq', 7, true);


--
-- Name: module_id_seq; Type: SEQUENCE SET; Schema: public; Owner: -
--

SELECT pg_catalog.setval('public.module_id_seq', 19, true);


--
-- Name: project_id_seq; Type: SEQUENCE SET; Schema: public; Owner: -
--

SELECT pg_catalog.setval('public.project_id_seq', 30, true);


--
-- Name: project_status_id_seq; Type: SEQUENCE SET; Schema: public; Owner: -
--

SELECT pg_catalog.setval('public.project_status_id_seq', 3, true);


--
-- Name: project_type_id_seq; Type: SEQUENCE SET; Schema: public; Owner: -
--

SELECT pg_catalog.setval('public.project_type_id_seq', 3, true);


--
-- Name: refresh_tokens_id_seq; Type: SEQUENCE SET; Schema: public; Owner: -
--

SELECT pg_catalog.setval('public.refresh_tokens_id_seq', 1, false);


--
-- Name: role_id_seq; Type: SEQUENCE SET; Schema: public; Owner: -
--

SELECT pg_catalog.setval('public.role_id_seq', 91, true);


--
-- Name: task_id_seq; Type: SEQUENCE SET; Schema: public; Owner: -
--

SELECT pg_catalog.setval('public.task_id_seq', 90, true);


--
-- Name: task_status_id_seq; Type: SEQUENCE SET; Schema: public; Owner: -
--

SELECT pg_catalog.setval('public.task_status_id_seq', 3, true);


--
-- Name: user_id_seq; Type: SEQUENCE SET; Schema: public; Owner: -
--

SELECT pg_catalog.setval('public.user_id_seq', 1, true);


--
-- Name: address address_pkey; Type: CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.address
    ADD CONSTRAINT address_pkey PRIMARY KEY (id);


--
-- Name: client_label client_label_pkey; Type: CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.client_label
    ADD CONSTRAINT client_label_pkey PRIMARY KEY (client_id, label_id);


--
-- Name: client client_pkey; Type: CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.client
    ADD CONSTRAINT client_pkey PRIMARY KEY (id);


--
-- Name: contact contact_pkey; Type: CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.contact
    ADD CONSTRAINT contact_pkey PRIMARY KEY (id);


--
-- Name: contact_type contact_type_pkey; Type: CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.contact_type
    ADD CONSTRAINT contact_type_pkey PRIMARY KEY (id);


--
-- Name: country country_pkey; Type: CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.country
    ADD CONSTRAINT country_pkey PRIMARY KEY (id);


--
-- Name: doctrine_migration_versions doctrine_migration_versions_pkey; Type: CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.doctrine_migration_versions
    ADD CONSTRAINT doctrine_migration_versions_pkey PRIMARY KEY (version);


--
-- Name: document_file document_file_pkey; Type: CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.document_file
    ADD CONSTRAINT document_file_pkey PRIMARY KEY (document_id, file_id);


--
-- Name: document document_pkey; Type: CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.document
    ADD CONSTRAINT document_pkey PRIMARY KEY (id);


--
-- Name: file file_pkey; Type: CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.file
    ADD CONSTRAINT file_pkey PRIMARY KEY (id);


--
-- Name: group group_pkey; Type: CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public."group"
    ADD CONSTRAINT group_pkey PRIMARY KEY (id);


--
-- Name: group_role group_role_pkey; Type: CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.group_role
    ADD CONSTRAINT group_role_pkey PRIMARY KEY (group_id, role_id);


--
-- Name: history history_pkey; Type: CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.history
    ADD CONSTRAINT history_pkey PRIMARY KEY (id);


--
-- Name: label label_pkey; Type: CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.label
    ADD CONSTRAINT label_pkey PRIMARY KEY (id);


--
-- Name: language language_pkey; Type: CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.language
    ADD CONSTRAINT language_pkey PRIMARY KEY (id);


--
-- Name: module module_pkey; Type: CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.module
    ADD CONSTRAINT module_pkey PRIMARY KEY (id);


--
-- Name: project_document project_document_pkey; Type: CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.project_document
    ADD CONSTRAINT project_document_pkey PRIMARY KEY (project_id, document_id);


--
-- Name: project project_pkey; Type: CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.project
    ADD CONSTRAINT project_pkey PRIMARY KEY (id);


--
-- Name: project_status project_status_pkey; Type: CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.project_status
    ADD CONSTRAINT project_status_pkey PRIMARY KEY (id);


--
-- Name: project_type project_type_pkey; Type: CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.project_type
    ADD CONSTRAINT project_type_pkey PRIMARY KEY (id);


--
-- Name: refresh_tokens refresh_tokens_pkey; Type: CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.refresh_tokens
    ADD CONSTRAINT refresh_tokens_pkey PRIMARY KEY (id);


--
-- Name: role role_pkey; Type: CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.role
    ADD CONSTRAINT role_pkey PRIMARY KEY (id);


--
-- Name: task task_pkey; Type: CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.task
    ADD CONSTRAINT task_pkey PRIMARY KEY (id);


--
-- Name: task_status task_status_pkey; Type: CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.task_status
    ADD CONSTRAINT task_status_pkey PRIMARY KEY (id);


--
-- Name: user_group user_group_pkey; Type: CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.user_group
    ADD CONSTRAINT user_group_pkey PRIMARY KEY (user_id, group_id);


--
-- Name: user user_pkey; Type: CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public."user"
    ADD CONSTRAINT user_pkey PRIMARY KEY (id);


--
-- Name: idx_2b2bba8393cb796c; Type: INDEX; Schema: public; Owner: -
--

CREATE INDEX idx_2b2bba8393cb796c ON public.document_file USING btree (file_id);


--
-- Name: idx_2b2bba83c33f7837; Type: INDEX; Schema: public; Owner: -
--

CREATE INDEX idx_2b2bba83c33f7837 ON public.document_file USING btree (document_id);


--
-- Name: idx_2fb3d0ee19eb6921; Type: INDEX; Schema: public; Owner: -
--

CREATE INDEX idx_2fb3d0ee19eb6921 ON public.project USING btree (client_id);


--
-- Name: idx_2fb3d0ee6bf700bd; Type: INDEX; Schema: public; Owner: -
--

CREATE INDEX idx_2fb3d0ee6bf700bd ON public.project USING btree (status_id);


--
-- Name: idx_2fb3d0eec54c8c93; Type: INDEX; Schema: public; Owner: -
--

CREATE INDEX idx_2fb3d0eec54c8c93 ON public.project USING btree (type_id);


--
-- Name: idx_4c62e63819eb6921; Type: INDEX; Schema: public; Owner: -
--

CREATE INDEX idx_4c62e63819eb6921 ON public.contact USING btree (client_id);


--
-- Name: idx_4c62e6385f63ad12; Type: INDEX; Schema: public; Owner: -
--

CREATE INDEX idx_4c62e6385f63ad12 ON public.contact USING btree (contact_type_id);


--
-- Name: idx_527edb25166d1f9c; Type: INDEX; Schema: public; Owner: -
--

CREATE INDEX idx_527edb25166d1f9c ON public.task USING btree (project_id);


--
-- Name: idx_527edb2559ec7d60; Type: INDEX; Schema: public; Owner: -
--

CREATE INDEX idx_527edb2559ec7d60 ON public.task USING btree (assignee_id);


--
-- Name: idx_527edb256bf700bd; Type: INDEX; Schema: public; Owner: -
--

CREATE INDEX idx_527edb256bf700bd ON public.task USING btree (status_id);


--
-- Name: idx_57698a6aafc2b591; Type: INDEX; Schema: public; Owner: -
--

CREATE INDEX idx_57698a6aafc2b591 ON public.role USING btree (module_id);


--
-- Name: idx_7e33d11ad60322ac; Type: INDEX; Schema: public; Owner: -
--

CREATE INDEX idx_7e33d11ad60322ac ON public.group_role USING btree (role_id);


--
-- Name: idx_7e33d11afe54d947; Type: INDEX; Schema: public; Owner: -
--

CREATE INDEX idx_7e33d11afe54d947 ON public.group_role USING btree (group_id);


--
-- Name: idx_8d93d64982f1baf4; Type: INDEX; Schema: public; Owner: -
--

CREATE INDEX idx_8d93d64982f1baf4 ON public."user" USING btree (language_id);


--
-- Name: idx_8f02bf9da76ed395; Type: INDEX; Schema: public; Owner: -
--

CREATE INDEX idx_8f02bf9da76ed395 ON public.user_group USING btree (user_id);


--
-- Name: idx_8f02bf9dfe54d947; Type: INDEX; Schema: public; Owner: -
--

CREATE INDEX idx_8f02bf9dfe54d947 ON public.user_group USING btree (group_id);


--
-- Name: idx_adcacc5f19eb6921; Type: INDEX; Schema: public; Owner: -
--

CREATE INDEX idx_adcacc5f19eb6921 ON public.client_label USING btree (client_id);


--
-- Name: idx_adcacc5f33b92f39; Type: INDEX; Schema: public; Owner: -
--

CREATE INDEX idx_adcacc5f33b92f39 ON public.client_label USING btree (label_id);


--
-- Name: idx_d4e6f8119eb6921; Type: INDEX; Schema: public; Owner: -
--

CREATE INDEX idx_d4e6f8119eb6921 ON public.address USING btree (client_id);


--
-- Name: idx_d4e6f81f92f3e70; Type: INDEX; Schema: public; Owner: -
--

CREATE INDEX idx_d4e6f81f92f3e70 ON public.address USING btree (country_id);


--
-- Name: idx_d8698a7619eb6921; Type: INDEX; Schema: public; Owner: -
--

CREATE INDEX idx_d8698a7619eb6921 ON public.document USING btree (client_id);


--
-- Name: idx_e52701ad166d1f9c; Type: INDEX; Schema: public; Owner: -
--

CREATE INDEX idx_e52701ad166d1f9c ON public.project_document USING btree (project_id);


--
-- Name: idx_e52701adc33f7837; Type: INDEX; Schema: public; Owner: -
--

CREATE INDEX idx_e52701adc33f7837 ON public.project_document USING btree (document_id);


--
-- Name: uniq_57698a6a57698a6a; Type: INDEX; Schema: public; Owner: -
--

CREATE UNIQUE INDEX uniq_57698a6a57698a6a ON public.role USING btree (role);


--
-- Name: uniq_6dc044c55e237e06; Type: INDEX; Schema: public; Owner: -
--

CREATE UNIQUE INDEX uniq_6dc044c55e237e06 ON public."group" USING btree (name);


--
-- Name: uniq_8d93d649e7927c74; Type: INDEX; Schema: public; Owner: -
--

CREATE UNIQUE INDEX uniq_8d93d649e7927c74 ON public."user" USING btree (email);


--
-- Name: uniq_8d93d649f85e0677; Type: INDEX; Schema: public; Owner: -
--

CREATE UNIQUE INDEX uniq_8d93d649f85e0677 ON public."user" USING btree (username);


--
-- Name: uniq_9bace7e1c74f2195; Type: INDEX; Schema: public; Owner: -
--

CREATE UNIQUE INDEX uniq_9bace7e1c74f2195 ON public.refresh_tokens USING btree (refresh_token);


--
-- Name: uniq_c2426285e237e06; Type: INDEX; Schema: public; Owner: -
--

CREATE UNIQUE INDEX uniq_c2426285e237e06 ON public.module USING btree (name);


--
-- Name: uniq_c7440455f85e0677; Type: INDEX; Schema: public; Owner: -
--

CREATE UNIQUE INDEX uniq_c7440455f85e0677 ON public.client USING btree (username);


--
-- Name: document_file fk_2b2bba8393cb796c; Type: FK CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.document_file
    ADD CONSTRAINT fk_2b2bba8393cb796c FOREIGN KEY (file_id) REFERENCES public.file(id) ON DELETE CASCADE;


--
-- Name: document_file fk_2b2bba83c33f7837; Type: FK CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.document_file
    ADD CONSTRAINT fk_2b2bba83c33f7837 FOREIGN KEY (document_id) REFERENCES public.document(id) ON DELETE CASCADE;


--
-- Name: project fk_2fb3d0ee19eb6921; Type: FK CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.project
    ADD CONSTRAINT fk_2fb3d0ee19eb6921 FOREIGN KEY (client_id) REFERENCES public.client(id);


--
-- Name: project fk_2fb3d0ee6bf700bd; Type: FK CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.project
    ADD CONSTRAINT fk_2fb3d0ee6bf700bd FOREIGN KEY (status_id) REFERENCES public.project_status(id);


--
-- Name: project fk_2fb3d0eec54c8c93; Type: FK CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.project
    ADD CONSTRAINT fk_2fb3d0eec54c8c93 FOREIGN KEY (type_id) REFERENCES public.project_type(id);


--
-- Name: contact fk_4c62e63819eb6921; Type: FK CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.contact
    ADD CONSTRAINT fk_4c62e63819eb6921 FOREIGN KEY (client_id) REFERENCES public.client(id);


--
-- Name: contact fk_4c62e6385f63ad12; Type: FK CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.contact
    ADD CONSTRAINT fk_4c62e6385f63ad12 FOREIGN KEY (contact_type_id) REFERENCES public.contact_type(id);


--
-- Name: task fk_527edb25166d1f9c; Type: FK CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.task
    ADD CONSTRAINT fk_527edb25166d1f9c FOREIGN KEY (project_id) REFERENCES public.project(id);


--
-- Name: task fk_527edb2559ec7d60; Type: FK CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.task
    ADD CONSTRAINT fk_527edb2559ec7d60 FOREIGN KEY (assignee_id) REFERENCES public."user"(id);


--
-- Name: task fk_527edb256bf700bd; Type: FK CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.task
    ADD CONSTRAINT fk_527edb256bf700bd FOREIGN KEY (status_id) REFERENCES public.task_status(id);


--
-- Name: role fk_57698a6aafc2b591; Type: FK CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.role
    ADD CONSTRAINT fk_57698a6aafc2b591 FOREIGN KEY (module_id) REFERENCES public.module(id);


--
-- Name: group_role fk_7e33d11ad60322ac; Type: FK CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.group_role
    ADD CONSTRAINT fk_7e33d11ad60322ac FOREIGN KEY (role_id) REFERENCES public.role(id) ON DELETE CASCADE;


--
-- Name: group_role fk_7e33d11afe54d947; Type: FK CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.group_role
    ADD CONSTRAINT fk_7e33d11afe54d947 FOREIGN KEY (group_id) REFERENCES public."group"(id) ON DELETE CASCADE;


--
-- Name: user fk_8d93d64982f1baf4; Type: FK CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public."user"
    ADD CONSTRAINT fk_8d93d64982f1baf4 FOREIGN KEY (language_id) REFERENCES public.language(id);


--
-- Name: user_group fk_8f02bf9da76ed395; Type: FK CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.user_group
    ADD CONSTRAINT fk_8f02bf9da76ed395 FOREIGN KEY (user_id) REFERENCES public."user"(id) ON DELETE CASCADE;


--
-- Name: user_group fk_8f02bf9dfe54d947; Type: FK CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.user_group
    ADD CONSTRAINT fk_8f02bf9dfe54d947 FOREIGN KEY (group_id) REFERENCES public."group"(id) ON DELETE CASCADE;


--
-- Name: client_label fk_adcacc5f19eb6921; Type: FK CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.client_label
    ADD CONSTRAINT fk_adcacc5f19eb6921 FOREIGN KEY (client_id) REFERENCES public.client(id) ON DELETE CASCADE;


--
-- Name: client_label fk_adcacc5f33b92f39; Type: FK CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.client_label
    ADD CONSTRAINT fk_adcacc5f33b92f39 FOREIGN KEY (label_id) REFERENCES public.label(id) ON DELETE CASCADE;


--
-- Name: address fk_d4e6f8119eb6921; Type: FK CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.address
    ADD CONSTRAINT fk_d4e6f8119eb6921 FOREIGN KEY (client_id) REFERENCES public.client(id);


--
-- Name: address fk_d4e6f81f92f3e70; Type: FK CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.address
    ADD CONSTRAINT fk_d4e6f81f92f3e70 FOREIGN KEY (country_id) REFERENCES public.country(id);


--
-- Name: document fk_d8698a7619eb6921; Type: FK CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.document
    ADD CONSTRAINT fk_d8698a7619eb6921 FOREIGN KEY (client_id) REFERENCES public.client(id);


--
-- Name: project_document fk_e52701ad166d1f9c; Type: FK CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.project_document
    ADD CONSTRAINT fk_e52701ad166d1f9c FOREIGN KEY (project_id) REFERENCES public.project(id) ON DELETE CASCADE;


--
-- Name: project_document fk_e52701adc33f7837; Type: FK CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.project_document
    ADD CONSTRAINT fk_e52701adc33f7837 FOREIGN KEY (document_id) REFERENCES public.document(id) ON DELETE CASCADE;


--
-- PostgreSQL database dump complete
--


