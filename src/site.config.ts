export const siteConfig = {
  name: "Denis Karpovskii",
  microblog: {
    instanceUrl: "https://social.geext.xyz",
    account: "geext",
    pageSize: 18,
    fetchLimit: 100,
  },
  profile: {
    about:
      "A proud software engineer from Russia, living in Georgia 🇬🇪. Also a film photographer, a gamer, a music lover and a sweet tooth",
    avatarUrl:
      "https://photos.geext.xyz/images/109cb2c22dcdbe34ab6d02725798a8fa6462a120dee2efb3c9731b4eea7b19cd.avif",
    backgroundPhotoId:
      "3c26b87cf16e0cf227b2ec922577406d3056d1f30fbe3a5de3843cbf2529e4ab",
    socialLinks: [
      {
        label: "Instagram",
        icon: "instagram",
        href: "https://www.instagram.com/geext29/",
      },
      {
        label: "LinkedIn",
        icon: "linkedin",
        href: "https://www.linkedin.com/in/geext/",
      },
      {
        label: "GitHub",
        icon: "github",
        href: "https://github.com/geext-dk",
      },
      {
        label: "Fediverse",
        icon: "fediverse",
        href: "https://social.geext.xyz/@geext"
      }
    ],
  },
} as const;
