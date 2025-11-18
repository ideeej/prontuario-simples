"use client";

import {
  Drawer,
  DrawerContent,
  Navbar,
  NavbarBrand,
  NavbarContent,
  NavbarItem,
  NavbarMenuToggle,
  NavbarMenu,
  NavbarMenuItem,
  Link,
  Button,
  useDisclosure,
  DrawerBody,
  DrawerHeader,
} from "@heroui/react";

import ThemeSwitchButton from "../ThemeSwitchButton/ThemeSwitchButton";

export const AcmeLogo = () => {
  return (
    <svg fill="none" height="36" viewBox="0 0 32 32" width="36">
      <path
        clipRule="evenodd"
        d="M17.6482 10.1305L15.8785 7.02583L7.02979 22.5499H10.5278L17.6482 10.1305ZM19.8798 14.0457L18.11 17.1983L19.394 19.4511H16.8453L15.1056 22.5499H24.7272L19.8798 14.0457Z"
        fill="currentColor"
        fillRule="evenodd"
      />
    </svg>
  );
};

export default function Header() {
  const { isOpen, onOpen, onOpenChange } = useDisclosure();

  const menuItems = [
    { title: "Perfil", link: "/profile" },
    { title: "Dashboard", link: "/dashboard" },
    { title: "Pacientes", link: "/patients" },
    { title: "Sessões", link: "/sessions" },
    { title: "Agenda", link: "/calendar" },
    { title: "Financeiro", link: "/finance" },
    { title: "Ajuda", link: "/help" },
    { title: "Sair", link: "/logout" },
  ];

  return (
    <Navbar
      className="bg-default-100 text-default-900"
      isMenuOpen={isOpen}
      onMenuOpenChange={onOpenChange}
    >
      <NavbarContent>
        <NavbarMenuToggle />
        <NavbarBrand>
          <AcmeLogo />
          <p className="font-bold text-inherit">Eduarda Dal Bianco</p>
        </NavbarBrand>
      </NavbarContent>

      {/* 
      <NavbarContent className="hidden sm:flex gap-4" justify="start">
        <NavbarItem>
          <Link className="text-default-900" href="/patients">
            Pacientes
          </Link>
        </NavbarItem>
        <NavbarItem>
          <Link className="text-default-900" href="/appointments">
            Agendamentos
          </Link>
        </NavbarItem>
        <NavbarItem>
          <Link className="text-default-900" href="/finance">
            Financeiro
          </Link>
        </NavbarItem>
      </NavbarContent>
*/}

      <NavbarContent justify="end">
        <ThemeSwitchButton />
        <NavbarItem>
          <Button as={Link} href="/auth">
            Entrar
          </Button>
        </NavbarItem>
      </NavbarContent>
      <NavbarMenu>
        <Drawer placement="left" isOpen={isOpen} onOpenChange={onOpenChange}>
          <DrawerContent>
            {(onClose) => (
              <>
                <DrawerHeader>Menu</DrawerHeader>
                <DrawerBody>
                  {menuItems.map((item, index) => (
                    <NavbarMenuItem
                      className="list-none"
                      key={`${item}-${index}`}
                    >
                      <Link
                        className="text-primary w-full"
                        size="lg"
                        href={item.link}
                        onPress={onClose}
                      >
                        {item.title}
                      </Link>
                    </NavbarMenuItem>
                  ))}
                </DrawerBody>
              </>
            )}
          </DrawerContent>
        </Drawer>
      </NavbarMenu>
    </Navbar>
  );
}
