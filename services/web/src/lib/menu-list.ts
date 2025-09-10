import { TimerIcon } from "@radix-ui/react-icons";
import { Users, Settings, LayoutGrid, LucideIcon, School, HistoryIcon, CalendarIcon, Users2, UserCog, UserCircle, BookUser, MessageCircle, Import } from "lucide-react";

type Submenu = {
  href: string;
  label: string;
  active: boolean;
};

type Menu = {
  href: string;
  label: string;
  active: boolean;
  icon: LucideIcon;
  submenus: Submenu[];
};

type Group = {
  groupLabel: string;
  menus: Menu[];
};

export function getMenuList(pathname: string): Group[] {
  return [
    {
      groupLabel: "",
      menus: [
        {
          href: "/dashboard",
          label: "Tableau de bord",
          active: false,
          icon: LayoutGrid,
          submenus: [
            {
              href: "/dashboard-stats",
              label: "Suivi H",
              active: pathname.includes("/dashboard-stats")
            },
            {
              href: "/dashboard-rates",
              label: "Taux E",
              active: pathname.includes("/dashboard-rates")
            },
            {
              href: "/dashboard-exports",
              label: "Exports",
              active: pathname.includes("/dashboard-exports")
            }
          ]
        }
      ]
    },
    {
      groupLabel: "",
      menus: [
        {
          href: "/settings-users",
          label: "Utilisateurs",
          active: pathname.includes("/settings-users"),
          icon: BookUser,
          submenus: [
            {
              href: "/roles",
              label: "Rôles",
              active: pathname.includes("/roles")
            },
            {
              href: "/users",
              label: "Utilisateurs",
              active: pathname.includes("/users")
            }
          ]
        },
        {
          href: "/settings-structures",
          label: "Structures",
          active: pathname.includes("/settings-structures"),
          icon: School,
          submenus: [
            {
              href: "/municipalities",
              label: "Communes",
              active: pathname.includes("/municipalities")
            },
            {
              href: "/activities",
              label: "Activités structure",
              active: pathname.includes("/activities")
            },
            {
              href: "/sectors",
              label: "Secteurs",
              active: pathname.includes("/sectors")
            },
            {
              href: "/schools",
              label: "Ecoles",
              active: pathname.includes("/schools")
            },
          ]
        },
        {
          href: "/settings-agents",
          label: "Agents",
          active: pathname.includes("/settings-agents"),
          icon: Users,
          submenus: [
            {
              href: "/statuses",
              label: "Statuts",
              active: pathname.includes("/statuses")
            },
            {
              href: "/sub_statuses",
              label: "Sous Statuts",
              active: pathname.includes("/sub_statuses")
            },
            {
              href: "/jobs",
              label: "Métiers",
              active: pathname.includes("/jobs")
            },
            {
              href: "/sub_jobs",
              label: "Fonctions",
              active: pathname.includes("/sub_jobs")
            },
            {
              href: "/degrees",
              label: "Diplômes",
              active: pathname.includes("/degrees")
            },
            {
              href: "/agents",
              label: "Agents",
              active: pathname.includes("/agents")
            },
            {
              href: "/absences",
              label: "Absences",
              active: pathname.includes("/absences")
            },
          ]
        },
        {
          href: "/settings-weeks",
          label: "Semaines Types",
          active: pathname.includes("/settings-weeks"),
          icon: TimerIcon,
          submenus: [
            {
              href: "/days",
              label: "Configuration des Jours",
              active: pathname.includes("/days")
            },
            {
              href: "/weeks",
              label: "Semaines Types",
              active: pathname.includes("/weeks")
            }
          ]
        },
        {
          href: "/week-type",
          label: "Planning de la Semaine",
          active: pathname.includes("/week-type"),
          icon: CalendarIcon,
          submenus: []
        },
        {
          href: "/week-history",
          label: "Historique année scolaire",
          active: pathname.includes("/week-history"),
          icon: HistoryIcon,
          submenus: []
        },
        {
          href: "/notifications",
          label: "Notifications",
          active: pathname.includes("/notifications"),
          icon: MessageCircle,
          submenus: []
        },
        {
          href: "/settings",
          label: "Configurations",
          active: pathname.includes("/settings"),
          icon: Settings,
          submenus: []
        },
        {
          href: "/imports",
          label: "Importations",
          active: pathname.includes("/imports"),
          icon: Import,
          submenus: []
        },
        {
          href: "/account",
          label: "Profil",
          active: pathname.includes("/account"),
          icon: UserCircle,
          submenus: []
        }
      ]
    }
  ];
}
