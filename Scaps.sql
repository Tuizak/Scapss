create database Scaps;

use Scaps;

create table admin(
id int auto_increment primary key,
Usuario int,
password varchar(8)
);

create table gorras (
id int auto_increment primary key,
Nombre varchar (30),
precio float,
imagen varchar(1000),
descripcion varchar(1000)
);