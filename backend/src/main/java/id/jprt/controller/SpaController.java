package id.jprt.controller;

import org.springframework.stereotype.Controller;
import org.springframework.web.bind.annotation.GetMapping;

@Controller
public class SpaController {
    @GetMapping({"/", "/news", "/news/{id}", "/gallery", "/drivers", "/results", "/upcoming", "/gilakamu", "${jprt.admin.path:/jprt-control-x7k9p}"})
    public String forwardToFrontend() { return "forward:/index.html"; }
}
