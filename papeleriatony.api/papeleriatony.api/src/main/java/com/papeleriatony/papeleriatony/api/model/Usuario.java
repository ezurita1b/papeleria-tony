package com.papeleriatony.papeleriatony.api.model;

public class Usuario {

    private Integer idUsuario;
    private Integer idRol;
    private String nombre;
    private String apellidoPaterno;
    private String apellidoMaterno;
    private String correo;
    private String password;
    private String telefono;
    private Boolean estado;

    public Usuario() {
    }

    public Integer getIdUsuario() {
        return idUsuario;
    }

    public void setIdUsuario(
            Integer idUsuario) {

        this.idUsuario = idUsuario;
    }

    public Integer getIdRol() {
        return idRol;
    }

    public void setIdRol(
            Integer idRol) {

        this.idRol = idRol;
    }

    public String getNombre() {
        return nombre;
    }

    public void setNombre(
            String nombre) {

        this.nombre = nombre;
    }

    public String getApellidoPaterno() {
        return apellidoPaterno;
    }

    public void setApellidoPaterno(
            String apellidoPaterno) {

        this.apellidoPaterno =
                apellidoPaterno;
    }

    public String getApellidoMaterno() {
        return apellidoMaterno;
    }

    public void setApellidoMaterno(
            String apellidoMaterno) {

        this.apellidoMaterno =
                apellidoMaterno;
    }

    public String getCorreo() {
        return correo;
    }

    public void setCorreo(
            String correo) {

        this.correo = correo;
    }

    public String getPassword() {
        return password;
    }

    public void setPassword(
            String password) {

        this.password = password;
    }

    public String getTelefono() {
        return telefono;
    }

    public void setTelefono(
            String telefono) {

        this.telefono = telefono;
    }

    public Boolean getEstado() {
        return estado;
    }

    public void setEstado(
            Boolean estado) {

        this.estado = estado;
    }
}