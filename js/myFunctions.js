// jQuery
$(document).ready(function () {
  $(".details-checkbox").click(function () {
    const checkbox = $(this);
    const appId = checkbox.data("app-id");
    const actualCheckbox = checkbox.siblings(".toggle-checkbox.details");

    if (checkbox.hasClass("checked")) {
      checkbox.removeClass("checked");
      actualCheckbox.prop("checked", false);
      $(`#app-details-${appId}`).slideUp();
    } else {
      checkbox.addClass("checked");
      actualCheckbox.prop("checked", true);
      $(`#app-details-${appId}`).slideDown();
    }
  });

  $("#app-form").submit(function (e) {
    e.preventDefault();

    $(".error").remove();

    let isValid = true;

    const appName = $("#app-name").val().trim();
    const appNameRegex = /^[A-Za-z]+$/;
    if (!appNameRegex.test(appName)) {
      $("#app-name").after(
        '<div class="error">اسم التطبيق يجب أن يحتوي على أحرف إنجليزية فقط بدون فراغات أو أرقام</div>'
      );
      isValid = false;
    }

    const companyName = $("#company-name").val().trim();

    const companyNameRegex = /^[A-Za-z]+$/;
    if (!companyNameRegex.test(companyName)) {
      $("#company-name").after(
        '<div class="error">اسم الشركة يجب أن يحتوي على أحرف إنجليزية فقط بدون فراغات أو أرقام</div>'
      );
      isValid = false;
    }

    const website = $("#website").val().trim();

    const urlRegex =
      /^(https?:\/\/)?([\da-z.-]+)\.([a-z.]{2,6})([/\w .-]*)*\/?$/;
    if (!urlRegex.test(website)) {
      $("#website").after(
        '<div class="error">الرجاء إدخال رابط موقع إلكتروني صحيح</div>'
      );
      isValid = false;
    }

    const category = $("#category").val();

    if (category === "") {
      $("#category").after(
        '<div class="error">الرجاء اختيار مجال الاستخدام</div>'
      );
      isValid = false;
    }

    const description = $("#description").val().trim();

    if (description.length < 10) {
      $("#description").after(
        '<div class="error">الرجاء إدخال شرح مختصر (10 أحرف على الأقل)</div>'
      );
      isValid = false;
    }

    if (isValid) {
      const appData = {
        name: appName,
        company: companyName,
        website: website,
        isFree: $("#is-free").is(":checked"),
        category: category,
        description: description,
      };

      localStorage.setItem("newApp", JSON.stringify(appData));

      window.location.href = "apps.html";
    }
  });

  $("#reset-btn").click(function () {
    $("#app-form")[0].reset();
    $(".error").remove();
  });

  function addNewApp() {
    const newAppData = localStorage.getItem("newApp");

    if (newAppData) {
      const app = JSON.parse(newAppData);

      const appId = Date.now();

      const newAppRow = `
                <tr>
                      <td>${app.name}</td>
                    <td>${app.company}</td>
                    <td>${app.category}</td>
                    <td>
                        <div class="checkbox-container">
                            <input type="checkbox" class="toggle-checkbox free" data-app-id="${appId}" ${
        app.isFree ? "checked" : ""
      } disabled>
                             <div class="custom-checkbox free-checkbox ${
                               app.isFree ? "checked" : ""
                             }" data-app-id="${appId}" data-type="free"></div>
                        </div>
                    </td>
                    <td>
                        <div class="checkbox-container">
                              <input type="checkbox" class="toggle-checkbox details" data-app-id="${appId}">
                            <div class="custom-checkbox details-checkbox" data-app-id="${appId}" data-type="details"></div>
                        </div>
                    </td>
                </tr>
                <tr id="app-details-${appId}" class="app-details">
                    <td colspan="5">
                         <p><strong>عنوان الموقع الإلكتروني:</strong> <a href="${
                           app.website
                         }" target="_blank">${app.website}</a></p>
                        <p><strong>شرح مختصر:</strong> ${app.description}</p>
                        <div class="media-container">
                            <p>لا توجد وسائط متعددة مضافة</p>
                        </div>
                    </td>
                </tr>
            `;

      $("#apps-table").append(newAppRow);

      $(`[data-app-id="${appId}"][data-type="details"]`).click(function () {
        const checkbox = $(this);
        const actualCheckbox = checkbox.siblings(".toggle-checkbox.details");
        const detailsId = actualCheckbox.data("app-id");

        if (checkbox.hasClass("checked")) {
          checkbox.removeClass("checked");
          actualCheckbox.prop("checked", false);
          $(`#app-details-${detailsId}`).slideUp();
        } else {
          checkbox.addClass("checked");
          actualCheckbox.prop("checked", true);
          $(`#app-details-${detailsId}`).slideDown();
        }
      });

      localStorage.removeItem("newApp");
    }
  }

  if (window.location.pathname.includes("apps.html")) {
    addNewApp();
  }
});
