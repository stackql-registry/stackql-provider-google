--- 
title: inspect_templates
hide_title: false
hide_table_of_contents: false
keywords:
  - inspect_templates
  - dlp
  - google
  - infrastructure-as-code
  - configuration-as-data
  - cloud inventory
description: "Query, deploy and manage the inspect_templates resource in the google dlp service using SQL"
custom_edit_url: null
image: /img/stackql-google-provider-featured-image.png
---

import CopyableCode from '@site/src/components/CopyableCode/CopyableCode';
import CodeBlock from '@theme/CodeBlock';
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

Creates, updates, deletes, gets or lists an <code>inspect_templates</code> resource.

## Overview
<table><tbody>
<tr><td><b>Name</b></td><td><CopyableCode code="inspect_templates" /></td></tr>
<tr><td><b>Type</b></td><td>Resource</td></tr>
<tr><td><b>Id</b></td><td><CopyableCode code="google.dlp.inspect_templates" /></td></tr>
</tbody></table>

## Fields

The following fields are returned by `SELECT` queries:

<Tabs
    defaultValue="organizations_locations_inspect_templates_get"
    values={[
        { label: 'organizations_locations_inspect_templates_get', value: 'organizations_locations_inspect_templates_get' },
        { label: 'projects_locations_inspect_templates_get', value: 'projects_locations_inspect_templates_get' },
        { label: 'organizations_inspect_templates_get', value: 'organizations_inspect_templates_get' },
        { label: 'organizations_locations_inspect_templates_list', value: 'organizations_locations_inspect_templates_list' },
        { label: 'projects_inspect_templates_get', value: 'projects_inspect_templates_get' },
        { label: 'projects_locations_inspect_templates_list', value: 'projects_locations_inspect_templates_list' },
        { label: 'organizations_inspect_templates_list', value: 'organizations_inspect_templates_list' },
        { label: 'projects_inspect_templates_list', value: 'projects_inspect_templates_list' }
    ]}
>
<TabItem value="organizations_locations_inspect_templates_get">

<table>
<thead>
    <tr>
    <th>Name</th>
    <th>Datatype</th>
    <th>Description</th>
    </tr>
</thead>
<tbody>
<tr>
    <td><CopyableCode code="name" /></td>
    <td><code>string</code></td>
    <td>Output only. The template name. The template will have one of the following formats: `projects/PROJECT_ID/inspectTemplates/TEMPLATE_ID` OR `organizations/ORGANIZATION_ID/inspectTemplates/TEMPLATE_ID`;</td>
</tr>
<tr>
    <td><CopyableCode code="allowLimitedAvailabilityInfoTypes" /></td>
    <td><code>boolean</code></td>
    <td>Optional. Enables the use of [limited-availability built-in infoTypes](https://docs.cloud.google.com/sensitive-data-protection/docs/infotypes-reference#limited-availability-infotypes) in inspect_config. These infoTypes are supported only in specific regions and can cause scanning errors if used elsewhere.</td>
</tr>
<tr>
    <td><CopyableCode code="createTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. The creation timestamp of an inspectTemplate.</td>
</tr>
<tr>
    <td><CopyableCode code="description" /></td>
    <td><code>string</code></td>
    <td>Short description (max 256 chars).</td>
</tr>
<tr>
    <td><CopyableCode code="displayName" /></td>
    <td><code>string</code></td>
    <td>Display name (max 256 chars).</td>
</tr>
<tr>
    <td><CopyableCode code="inspectConfig" /></td>
    <td><code>object</code></td>
    <td>The core content of the template. Configuration of the scanning process. (id: GooglePrivacyDlpV2InspectConfig)</td>
</tr>
<tr>
    <td><CopyableCode code="updateTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. The last update timestamp of an inspectTemplate.</td>
</tr>
</tbody>
</table>
</TabItem>
<TabItem value="projects_locations_inspect_templates_get">

<table>
<thead>
    <tr>
    <th>Name</th>
    <th>Datatype</th>
    <th>Description</th>
    </tr>
</thead>
<tbody>
<tr>
    <td><CopyableCode code="name" /></td>
    <td><code>string</code></td>
    <td>Output only. The template name. The template will have one of the following formats: `projects/PROJECT_ID/inspectTemplates/TEMPLATE_ID` OR `organizations/ORGANIZATION_ID/inspectTemplates/TEMPLATE_ID`;</td>
</tr>
<tr>
    <td><CopyableCode code="allowLimitedAvailabilityInfoTypes" /></td>
    <td><code>boolean</code></td>
    <td>Optional. Enables the use of [limited-availability built-in infoTypes](https://docs.cloud.google.com/sensitive-data-protection/docs/infotypes-reference#limited-availability-infotypes) in inspect_config. These infoTypes are supported only in specific regions and can cause scanning errors if used elsewhere.</td>
</tr>
<tr>
    <td><CopyableCode code="createTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. The creation timestamp of an inspectTemplate.</td>
</tr>
<tr>
    <td><CopyableCode code="description" /></td>
    <td><code>string</code></td>
    <td>Short description (max 256 chars).</td>
</tr>
<tr>
    <td><CopyableCode code="displayName" /></td>
    <td><code>string</code></td>
    <td>Display name (max 256 chars).</td>
</tr>
<tr>
    <td><CopyableCode code="inspectConfig" /></td>
    <td><code>object</code></td>
    <td>The core content of the template. Configuration of the scanning process. (id: GooglePrivacyDlpV2InspectConfig)</td>
</tr>
<tr>
    <td><CopyableCode code="updateTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. The last update timestamp of an inspectTemplate.</td>
</tr>
</tbody>
</table>
</TabItem>
<TabItem value="organizations_inspect_templates_get">

<table>
<thead>
    <tr>
    <th>Name</th>
    <th>Datatype</th>
    <th>Description</th>
    </tr>
</thead>
<tbody>
<tr>
    <td><CopyableCode code="name" /></td>
    <td><code>string</code></td>
    <td>Output only. The template name. The template will have one of the following formats: `projects/PROJECT_ID/inspectTemplates/TEMPLATE_ID` OR `organizations/ORGANIZATION_ID/inspectTemplates/TEMPLATE_ID`;</td>
</tr>
<tr>
    <td><CopyableCode code="allowLimitedAvailabilityInfoTypes" /></td>
    <td><code>boolean</code></td>
    <td>Optional. Enables the use of [limited-availability built-in infoTypes](https://docs.cloud.google.com/sensitive-data-protection/docs/infotypes-reference#limited-availability-infotypes) in inspect_config. These infoTypes are supported only in specific regions and can cause scanning errors if used elsewhere.</td>
</tr>
<tr>
    <td><CopyableCode code="createTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. The creation timestamp of an inspectTemplate.</td>
</tr>
<tr>
    <td><CopyableCode code="description" /></td>
    <td><code>string</code></td>
    <td>Short description (max 256 chars).</td>
</tr>
<tr>
    <td><CopyableCode code="displayName" /></td>
    <td><code>string</code></td>
    <td>Display name (max 256 chars).</td>
</tr>
<tr>
    <td><CopyableCode code="inspectConfig" /></td>
    <td><code>object</code></td>
    <td>The core content of the template. Configuration of the scanning process. (id: GooglePrivacyDlpV2InspectConfig)</td>
</tr>
<tr>
    <td><CopyableCode code="updateTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. The last update timestamp of an inspectTemplate.</td>
</tr>
</tbody>
</table>
</TabItem>
<TabItem value="organizations_locations_inspect_templates_list">

<table>
<thead>
    <tr>
    <th>Name</th>
    <th>Datatype</th>
    <th>Description</th>
    </tr>
</thead>
<tbody>
<tr>
    <td><CopyableCode code="name" /></td>
    <td><code>string</code></td>
    <td>Output only. The template name. The template will have one of the following formats: `projects/PROJECT_ID/inspectTemplates/TEMPLATE_ID` OR `organizations/ORGANIZATION_ID/inspectTemplates/TEMPLATE_ID`;</td>
</tr>
<tr>
    <td><CopyableCode code="allowLimitedAvailabilityInfoTypes" /></td>
    <td><code>boolean</code></td>
    <td>Optional. Enables the use of [limited-availability built-in infoTypes](https://docs.cloud.google.com/sensitive-data-protection/docs/infotypes-reference#limited-availability-infotypes) in inspect_config. These infoTypes are supported only in specific regions and can cause scanning errors if used elsewhere.</td>
</tr>
<tr>
    <td><CopyableCode code="createTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. The creation timestamp of an inspectTemplate.</td>
</tr>
<tr>
    <td><CopyableCode code="description" /></td>
    <td><code>string</code></td>
    <td>Short description (max 256 chars).</td>
</tr>
<tr>
    <td><CopyableCode code="displayName" /></td>
    <td><code>string</code></td>
    <td>Display name (max 256 chars).</td>
</tr>
<tr>
    <td><CopyableCode code="inspectConfig" /></td>
    <td><code>object</code></td>
    <td>The core content of the template. Configuration of the scanning process. (id: GooglePrivacyDlpV2InspectConfig)</td>
</tr>
<tr>
    <td><CopyableCode code="updateTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. The last update timestamp of an inspectTemplate.</td>
</tr>
</tbody>
</table>
</TabItem>
<TabItem value="projects_inspect_templates_get">

<table>
<thead>
    <tr>
    <th>Name</th>
    <th>Datatype</th>
    <th>Description</th>
    </tr>
</thead>
<tbody>
<tr>
    <td><CopyableCode code="name" /></td>
    <td><code>string</code></td>
    <td>Output only. The template name. The template will have one of the following formats: `projects/PROJECT_ID/inspectTemplates/TEMPLATE_ID` OR `organizations/ORGANIZATION_ID/inspectTemplates/TEMPLATE_ID`;</td>
</tr>
<tr>
    <td><CopyableCode code="allowLimitedAvailabilityInfoTypes" /></td>
    <td><code>boolean</code></td>
    <td>Optional. Enables the use of [limited-availability built-in infoTypes](https://docs.cloud.google.com/sensitive-data-protection/docs/infotypes-reference#limited-availability-infotypes) in inspect_config. These infoTypes are supported only in specific regions and can cause scanning errors if used elsewhere.</td>
</tr>
<tr>
    <td><CopyableCode code="createTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. The creation timestamp of an inspectTemplate.</td>
</tr>
<tr>
    <td><CopyableCode code="description" /></td>
    <td><code>string</code></td>
    <td>Short description (max 256 chars).</td>
</tr>
<tr>
    <td><CopyableCode code="displayName" /></td>
    <td><code>string</code></td>
    <td>Display name (max 256 chars).</td>
</tr>
<tr>
    <td><CopyableCode code="inspectConfig" /></td>
    <td><code>object</code></td>
    <td>The core content of the template. Configuration of the scanning process. (id: GooglePrivacyDlpV2InspectConfig)</td>
</tr>
<tr>
    <td><CopyableCode code="updateTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. The last update timestamp of an inspectTemplate.</td>
</tr>
</tbody>
</table>
</TabItem>
<TabItem value="projects_locations_inspect_templates_list">

<table>
<thead>
    <tr>
    <th>Name</th>
    <th>Datatype</th>
    <th>Description</th>
    </tr>
</thead>
<tbody>
<tr>
    <td><CopyableCode code="name" /></td>
    <td><code>string</code></td>
    <td>Output only. The template name. The template will have one of the following formats: `projects/PROJECT_ID/inspectTemplates/TEMPLATE_ID` OR `organizations/ORGANIZATION_ID/inspectTemplates/TEMPLATE_ID`;</td>
</tr>
<tr>
    <td><CopyableCode code="allowLimitedAvailabilityInfoTypes" /></td>
    <td><code>boolean</code></td>
    <td>Optional. Enables the use of [limited-availability built-in infoTypes](https://docs.cloud.google.com/sensitive-data-protection/docs/infotypes-reference#limited-availability-infotypes) in inspect_config. These infoTypes are supported only in specific regions and can cause scanning errors if used elsewhere.</td>
</tr>
<tr>
    <td><CopyableCode code="createTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. The creation timestamp of an inspectTemplate.</td>
</tr>
<tr>
    <td><CopyableCode code="description" /></td>
    <td><code>string</code></td>
    <td>Short description (max 256 chars).</td>
</tr>
<tr>
    <td><CopyableCode code="displayName" /></td>
    <td><code>string</code></td>
    <td>Display name (max 256 chars).</td>
</tr>
<tr>
    <td><CopyableCode code="inspectConfig" /></td>
    <td><code>object</code></td>
    <td>The core content of the template. Configuration of the scanning process. (id: GooglePrivacyDlpV2InspectConfig)</td>
</tr>
<tr>
    <td><CopyableCode code="updateTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. The last update timestamp of an inspectTemplate.</td>
</tr>
</tbody>
</table>
</TabItem>
<TabItem value="organizations_inspect_templates_list">

<table>
<thead>
    <tr>
    <th>Name</th>
    <th>Datatype</th>
    <th>Description</th>
    </tr>
</thead>
<tbody>
<tr>
    <td><CopyableCode code="name" /></td>
    <td><code>string</code></td>
    <td>Output only. The template name. The template will have one of the following formats: `projects/PROJECT_ID/inspectTemplates/TEMPLATE_ID` OR `organizations/ORGANIZATION_ID/inspectTemplates/TEMPLATE_ID`;</td>
</tr>
<tr>
    <td><CopyableCode code="allowLimitedAvailabilityInfoTypes" /></td>
    <td><code>boolean</code></td>
    <td>Optional. Enables the use of [limited-availability built-in infoTypes](https://docs.cloud.google.com/sensitive-data-protection/docs/infotypes-reference#limited-availability-infotypes) in inspect_config. These infoTypes are supported only in specific regions and can cause scanning errors if used elsewhere.</td>
</tr>
<tr>
    <td><CopyableCode code="createTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. The creation timestamp of an inspectTemplate.</td>
</tr>
<tr>
    <td><CopyableCode code="description" /></td>
    <td><code>string</code></td>
    <td>Short description (max 256 chars).</td>
</tr>
<tr>
    <td><CopyableCode code="displayName" /></td>
    <td><code>string</code></td>
    <td>Display name (max 256 chars).</td>
</tr>
<tr>
    <td><CopyableCode code="inspectConfig" /></td>
    <td><code>object</code></td>
    <td>The core content of the template. Configuration of the scanning process. (id: GooglePrivacyDlpV2InspectConfig)</td>
</tr>
<tr>
    <td><CopyableCode code="updateTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. The last update timestamp of an inspectTemplate.</td>
</tr>
</tbody>
</table>
</TabItem>
<TabItem value="projects_inspect_templates_list">

<table>
<thead>
    <tr>
    <th>Name</th>
    <th>Datatype</th>
    <th>Description</th>
    </tr>
</thead>
<tbody>
<tr>
    <td><CopyableCode code="name" /></td>
    <td><code>string</code></td>
    <td>Output only. The template name. The template will have one of the following formats: `projects/PROJECT_ID/inspectTemplates/TEMPLATE_ID` OR `organizations/ORGANIZATION_ID/inspectTemplates/TEMPLATE_ID`;</td>
</tr>
<tr>
    <td><CopyableCode code="allowLimitedAvailabilityInfoTypes" /></td>
    <td><code>boolean</code></td>
    <td>Optional. Enables the use of [limited-availability built-in infoTypes](https://docs.cloud.google.com/sensitive-data-protection/docs/infotypes-reference#limited-availability-infotypes) in inspect_config. These infoTypes are supported only in specific regions and can cause scanning errors if used elsewhere.</td>
</tr>
<tr>
    <td><CopyableCode code="createTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. The creation timestamp of an inspectTemplate.</td>
</tr>
<tr>
    <td><CopyableCode code="description" /></td>
    <td><code>string</code></td>
    <td>Short description (max 256 chars).</td>
</tr>
<tr>
    <td><CopyableCode code="displayName" /></td>
    <td><code>string</code></td>
    <td>Display name (max 256 chars).</td>
</tr>
<tr>
    <td><CopyableCode code="inspectConfig" /></td>
    <td><code>object</code></td>
    <td>The core content of the template. Configuration of the scanning process. (id: GooglePrivacyDlpV2InspectConfig)</td>
</tr>
<tr>
    <td><CopyableCode code="updateTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. The last update timestamp of an inspectTemplate.</td>
</tr>
</tbody>
</table>
</TabItem>
</Tabs>

## Methods

The following methods are available for this resource:

<table>
<thead>
    <tr>
    <th>Name</th>
    <th>Accessible by</th>
    <th>Required Params</th>
    <th>Optional Params</th>
    <th>Description</th>
    </tr>
</thead>
<tbody>
<tr>
    <td><a href="#organizations_locations_inspect_templates_get"><CopyableCode code="organizations_locations_inspect_templates_get" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-organizations_id"><code>organizations_id</code></a>, <a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-inspect_templates_id"><code>inspect_templates_id</code></a></td>
    <td></td>
    <td>Gets an InspectTemplate. See https://docs.cloud.google.com/sensitive-data-protection/docs/creating-templates to learn more.</td>
</tr>
<tr>
    <td><a href="#projects_locations_inspect_templates_get"><CopyableCode code="projects_locations_inspect_templates_get" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-inspect_templates_id"><code>inspect_templates_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>Gets an InspectTemplate. See https://docs.cloud.google.com/sensitive-data-protection/docs/creating-templates to learn more.</td>
</tr>
<tr>
    <td><a href="#organizations_inspect_templates_get"><CopyableCode code="organizations_inspect_templates_get" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-organizations_id"><code>organizations_id</code></a>, <a href="#parameter-inspect_templates_id"><code>inspect_templates_id</code></a></td>
    <td></td>
    <td>Gets an InspectTemplate. See https://docs.cloud.google.com/sensitive-data-protection/docs/creating-templates to learn more.</td>
</tr>
<tr>
    <td><a href="#organizations_locations_inspect_templates_list"><CopyableCode code="organizations_locations_inspect_templates_list" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-organizations_id"><code>organizations_id</code></a>, <a href="#parameter-locations_id"><code>locations_id</code></a></td>
    <td><a href="#parameter-location_id"><code>location_id</code></a>, <a href="#parameter-order_by"><code>order_by</code></a>, <a href="#parameter-page_size"><code>page_size</code></a>, <a href="#parameter-page_token"><code>page_token</code></a></td>
    <td>Lists InspectTemplates. See https://docs.cloud.google.com/sensitive-data-protection/docs/creating-templates to learn more.</td>
</tr>
<tr>
    <td><a href="#projects_inspect_templates_get"><CopyableCode code="projects_inspect_templates_get" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-inspect_templates_id"><code>inspect_templates_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>Gets an InspectTemplate. See https://docs.cloud.google.com/sensitive-data-protection/docs/creating-templates to learn more.</td>
</tr>
<tr>
    <td><a href="#projects_locations_inspect_templates_list"><CopyableCode code="projects_locations_inspect_templates_list" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-location_id"><code>location_id</code></a>, <a href="#parameter-order_by"><code>order_by</code></a>, <a href="#parameter-page_size"><code>page_size</code></a>, <a href="#parameter-page_token"><code>page_token</code></a></td>
    <td>Lists InspectTemplates. See https://docs.cloud.google.com/sensitive-data-protection/docs/creating-templates to learn more.</td>
</tr>
<tr>
    <td><a href="#organizations_inspect_templates_list"><CopyableCode code="organizations_inspect_templates_list" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-organizations_id"><code>organizations_id</code></a></td>
    <td><a href="#parameter-location_id"><code>location_id</code></a>, <a href="#parameter-order_by"><code>order_by</code></a>, <a href="#parameter-page_size"><code>page_size</code></a>, <a href="#parameter-page_token"><code>page_token</code></a></td>
    <td>Lists InspectTemplates. See https://docs.cloud.google.com/sensitive-data-protection/docs/creating-templates to learn more.</td>
</tr>
<tr>
    <td><a href="#projects_inspect_templates_list"><CopyableCode code="projects_inspect_templates_list" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-location_id"><code>location_id</code></a>, <a href="#parameter-order_by"><code>order_by</code></a>, <a href="#parameter-page_size"><code>page_size</code></a>, <a href="#parameter-page_token"><code>page_token</code></a></td>
    <td>Lists InspectTemplates. See https://docs.cloud.google.com/sensitive-data-protection/docs/creating-templates to learn more.</td>
</tr>
<tr>
    <td><a href="#organizations_locations_inspect_templates_create"><CopyableCode code="organizations_locations_inspect_templates_create" /></a></td>
    <td><CopyableCode code="insert" /></td>
    <td><a href="#parameter-organizations_id"><code>organizations_id</code></a>, <a href="#parameter-locations_id"><code>locations_id</code></a></td>
    <td></td>
    <td>Creates an InspectTemplate for reusing frequently used configuration for inspecting content, images, and storage. See https://docs.cloud.google.com/sensitive-data-protection/docs/creating-templates to learn more.</td>
</tr>
<tr>
    <td><a href="#projects_locations_inspect_templates_create"><CopyableCode code="projects_locations_inspect_templates_create" /></a></td>
    <td><CopyableCode code="insert" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>Creates an InspectTemplate for reusing frequently used configuration for inspecting content, images, and storage. See https://docs.cloud.google.com/sensitive-data-protection/docs/creating-templates to learn more.</td>
</tr>
<tr>
    <td><a href="#organizations_inspect_templates_create"><CopyableCode code="organizations_inspect_templates_create" /></a></td>
    <td><CopyableCode code="insert" /></td>
    <td><a href="#parameter-organizations_id"><code>organizations_id</code></a></td>
    <td></td>
    <td>Creates an InspectTemplate for reusing frequently used configuration for inspecting content, images, and storage. See https://docs.cloud.google.com/sensitive-data-protection/docs/creating-templates to learn more.</td>
</tr>
<tr>
    <td><a href="#projects_inspect_templates_create"><CopyableCode code="projects_inspect_templates_create" /></a></td>
    <td><CopyableCode code="insert" /></td>
    <td><a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>Creates an InspectTemplate for reusing frequently used configuration for inspecting content, images, and storage. See https://docs.cloud.google.com/sensitive-data-protection/docs/creating-templates to learn more.</td>
</tr>
<tr>
    <td><a href="#organizations_locations_inspect_templates_patch"><CopyableCode code="organizations_locations_inspect_templates_patch" /></a></td>
    <td><CopyableCode code="update" /></td>
    <td><a href="#parameter-organizations_id"><code>organizations_id</code></a>, <a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-inspect_templates_id"><code>inspect_templates_id</code></a></td>
    <td></td>
    <td>Updates the InspectTemplate. See https://docs.cloud.google.com/sensitive-data-protection/docs/creating-templates to learn more.</td>
</tr>
<tr>
    <td><a href="#projects_locations_inspect_templates_patch"><CopyableCode code="projects_locations_inspect_templates_patch" /></a></td>
    <td><CopyableCode code="update" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-inspect_templates_id"><code>inspect_templates_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>Updates the InspectTemplate. See https://docs.cloud.google.com/sensitive-data-protection/docs/creating-templates to learn more.</td>
</tr>
<tr>
    <td><a href="#organizations_inspect_templates_patch"><CopyableCode code="organizations_inspect_templates_patch" /></a></td>
    <td><CopyableCode code="update" /></td>
    <td><a href="#parameter-organizations_id"><code>organizations_id</code></a>, <a href="#parameter-inspect_templates_id"><code>inspect_templates_id</code></a></td>
    <td></td>
    <td>Updates the InspectTemplate. See https://docs.cloud.google.com/sensitive-data-protection/docs/creating-templates to learn more.</td>
</tr>
<tr>
    <td><a href="#projects_inspect_templates_patch"><CopyableCode code="projects_inspect_templates_patch" /></a></td>
    <td><CopyableCode code="update" /></td>
    <td><a href="#parameter-inspect_templates_id"><code>inspect_templates_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>Updates the InspectTemplate. See https://docs.cloud.google.com/sensitive-data-protection/docs/creating-templates to learn more.</td>
</tr>
<tr>
    <td><a href="#organizations_locations_inspect_templates_delete"><CopyableCode code="organizations_locations_inspect_templates_delete" /></a></td>
    <td><CopyableCode code="delete" /></td>
    <td><a href="#parameter-organizations_id"><code>organizations_id</code></a>, <a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-inspect_templates_id"><code>inspect_templates_id</code></a></td>
    <td></td>
    <td>Deletes an InspectTemplate. See https://docs.cloud.google.com/sensitive-data-protection/docs/creating-templates to learn more.</td>
</tr>
<tr>
    <td><a href="#projects_locations_inspect_templates_delete"><CopyableCode code="projects_locations_inspect_templates_delete" /></a></td>
    <td><CopyableCode code="delete" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-inspect_templates_id"><code>inspect_templates_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>Deletes an InspectTemplate. See https://docs.cloud.google.com/sensitive-data-protection/docs/creating-templates to learn more.</td>
</tr>
<tr>
    <td><a href="#organizations_inspect_templates_delete"><CopyableCode code="organizations_inspect_templates_delete" /></a></td>
    <td><CopyableCode code="delete" /></td>
    <td><a href="#parameter-organizations_id"><code>organizations_id</code></a>, <a href="#parameter-inspect_templates_id"><code>inspect_templates_id</code></a></td>
    <td></td>
    <td>Deletes an InspectTemplate. See https://docs.cloud.google.com/sensitive-data-protection/docs/creating-templates to learn more.</td>
</tr>
<tr>
    <td><a href="#projects_inspect_templates_delete"><CopyableCode code="projects_inspect_templates_delete" /></a></td>
    <td><CopyableCode code="delete" /></td>
    <td><a href="#parameter-inspect_templates_id"><code>inspect_templates_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>Deletes an InspectTemplate. See https://docs.cloud.google.com/sensitive-data-protection/docs/creating-templates to learn more.</td>
</tr>
</tbody>
</table>

## Parameters

Parameters can be passed in the `WHERE` clause of a query. Check the [Methods](#methods) section to see which parameters are required or optional for each operation.

<table>
<thead>
    <tr>
    <th>Name</th>
    <th>Datatype</th>
    <th>Description</th>
    </tr>
</thead>
<tbody>
<tr id="parameter-inspect_templates_id">
    <td><CopyableCode code="inspect_templates_id" /></td>
    <td><code>string</code></td>
    <td> (wire: inspectTemplatesId)</td>
</tr>
<tr id="parameter-locations_id">
    <td><CopyableCode code="locations_id" /></td>
    <td><code>string</code></td>
    <td> (wire: locationsId)</td>
</tr>
<tr id="parameter-organizations_id">
    <td><CopyableCode code="organizations_id" /></td>
    <td><code>string</code></td>
    <td> (wire: organizationsId)</td>
</tr>
<tr id="parameter-projectsId">
    <td><CopyableCode code="projectsId" /></td>
    <td><code>string</code></td>
    <td>Google Cloud project id. Resolved from the GOOGLE_PROJECT environment variable when it is set (x-stackQL-envVar); otherwise it must be supplied on every query as WHERE projectsId = '&lt;project&gt;'. A WHERE value always takes precedence over the environment. (x-stackQL-envVar: GOOGLE_PROJECT)</td>
</tr>
<tr id="parameter-location_id">
    <td><CopyableCode code="location_id" /></td>
    <td><code>string</code></td>
    <td> (wire: locationId)</td>
</tr>
<tr id="parameter-order_by">
    <td><CopyableCode code="order_by" /></td>
    <td><code>string</code></td>
    <td> (wire: orderBy)</td>
</tr>
<tr id="parameter-page_size">
    <td><CopyableCode code="page_size" /></td>
    <td><code>integer (int32)</code></td>
    <td> (wire: pageSize)</td>
</tr>
<tr id="parameter-page_token">
    <td><CopyableCode code="page_token" /></td>
    <td><code>string</code></td>
    <td> (wire: pageToken)</td>
</tr>
</tbody>
</table>

## `SELECT` examples

<Tabs
    defaultValue="organizations_locations_inspect_templates_get"
    values={[
        { label: 'organizations_locations_inspect_templates_get', value: 'organizations_locations_inspect_templates_get' },
        { label: 'projects_locations_inspect_templates_get', value: 'projects_locations_inspect_templates_get' },
        { label: 'organizations_inspect_templates_get', value: 'organizations_inspect_templates_get' },
        { label: 'organizations_locations_inspect_templates_list', value: 'organizations_locations_inspect_templates_list' },
        { label: 'projects_inspect_templates_get', value: 'projects_inspect_templates_get' },
        { label: 'projects_locations_inspect_templates_list', value: 'projects_locations_inspect_templates_list' },
        { label: 'organizations_inspect_templates_list', value: 'organizations_inspect_templates_list' },
        { label: 'projects_inspect_templates_list', value: 'projects_inspect_templates_list' }
    ]}
>
<TabItem value="organizations_locations_inspect_templates_get">

Gets an InspectTemplate. See https://docs.cloud.google.com/sensitive-data-protection/docs/creating-templates to learn more.

```sql
SELECT
name,
allowLimitedAvailabilityInfoTypes,
createTime,
description,
displayName,
inspectConfig,
updateTime
FROM google.dlp.inspect_templates
WHERE organizations_id = '{{ organizations_id }}' -- required
AND locations_id = '{{ locations_id }}' -- required
AND inspect_templates_id = '{{ inspect_templates_id }}' -- required
;
```
</TabItem>
<TabItem value="projects_locations_inspect_templates_get">

Gets an InspectTemplate. See https://docs.cloud.google.com/sensitive-data-protection/docs/creating-templates to learn more.

```sql
SELECT
name,
allowLimitedAvailabilityInfoTypes,
createTime,
description,
displayName,
inspectConfig,
updateTime
FROM google.dlp.inspect_templates
WHERE locations_id = '{{ locations_id }}' -- required
AND inspect_templates_id = '{{ inspect_templates_id }}' -- required
AND projectsId = '{{ projectsId }}' -- required
;
```
</TabItem>
<TabItem value="organizations_inspect_templates_get">

Gets an InspectTemplate. See https://docs.cloud.google.com/sensitive-data-protection/docs/creating-templates to learn more.

```sql
SELECT
name,
allowLimitedAvailabilityInfoTypes,
createTime,
description,
displayName,
inspectConfig,
updateTime
FROM google.dlp.inspect_templates
WHERE organizations_id = '{{ organizations_id }}' -- required
AND inspect_templates_id = '{{ inspect_templates_id }}' -- required
;
```
</TabItem>
<TabItem value="organizations_locations_inspect_templates_list">

Lists InspectTemplates. See https://docs.cloud.google.com/sensitive-data-protection/docs/creating-templates to learn more.

```sql
SELECT
name,
allowLimitedAvailabilityInfoTypes,
createTime,
description,
displayName,
inspectConfig,
updateTime
FROM google.dlp.inspect_templates
WHERE organizations_id = '{{ organizations_id }}' -- required
AND locations_id = '{{ locations_id }}' -- required
AND location_id = '{{ location_id }}'
AND order_by = '{{ order_by }}'
AND page_size = '{{ page_size }}'
AND page_token = '{{ page_token }}'
;
```
</TabItem>
<TabItem value="projects_inspect_templates_get">

Gets an InspectTemplate. See https://docs.cloud.google.com/sensitive-data-protection/docs/creating-templates to learn more.

```sql
SELECT
name,
allowLimitedAvailabilityInfoTypes,
createTime,
description,
displayName,
inspectConfig,
updateTime
FROM google.dlp.inspect_templates
WHERE inspect_templates_id = '{{ inspect_templates_id }}' -- required
AND projectsId = '{{ projectsId }}' -- required
;
```
</TabItem>
<TabItem value="projects_locations_inspect_templates_list">

Lists InspectTemplates. See https://docs.cloud.google.com/sensitive-data-protection/docs/creating-templates to learn more.

```sql
SELECT
name,
allowLimitedAvailabilityInfoTypes,
createTime,
description,
displayName,
inspectConfig,
updateTime
FROM google.dlp.inspect_templates
WHERE locations_id = '{{ locations_id }}' -- required
AND projectsId = '{{ projectsId }}' -- required
AND location_id = '{{ location_id }}'
AND order_by = '{{ order_by }}'
AND page_size = '{{ page_size }}'
AND page_token = '{{ page_token }}'
;
```
</TabItem>
<TabItem value="organizations_inspect_templates_list">

Lists InspectTemplates. See https://docs.cloud.google.com/sensitive-data-protection/docs/creating-templates to learn more.

```sql
SELECT
name,
allowLimitedAvailabilityInfoTypes,
createTime,
description,
displayName,
inspectConfig,
updateTime
FROM google.dlp.inspect_templates
WHERE organizations_id = '{{ organizations_id }}' -- required
AND location_id = '{{ location_id }}'
AND order_by = '{{ order_by }}'
AND page_size = '{{ page_size }}'
AND page_token = '{{ page_token }}'
;
```
</TabItem>
<TabItem value="projects_inspect_templates_list">

Lists InspectTemplates. See https://docs.cloud.google.com/sensitive-data-protection/docs/creating-templates to learn more.

```sql
SELECT
name,
allowLimitedAvailabilityInfoTypes,
createTime,
description,
displayName,
inspectConfig,
updateTime
FROM google.dlp.inspect_templates
WHERE projectsId = '{{ projectsId }}' -- required
AND location_id = '{{ location_id }}'
AND order_by = '{{ order_by }}'
AND page_size = '{{ page_size }}'
AND page_token = '{{ page_token }}'
;
```
</TabItem>
</Tabs>


## `INSERT` examples

<Tabs
    defaultValue="organizations_locations_inspect_templates_create"
    values={[
        { label: 'organizations_locations_inspect_templates_create', value: 'organizations_locations_inspect_templates_create' },
        { label: 'projects_locations_inspect_templates_create', value: 'projects_locations_inspect_templates_create' },
        { label: 'organizations_inspect_templates_create', value: 'organizations_inspect_templates_create' },
        { label: 'projects_inspect_templates_create', value: 'projects_inspect_templates_create' },
        { label: 'Manifest', value: 'manifest' }
    ]}
>
<TabItem value="organizations_locations_inspect_templates_create">

Creates an InspectTemplate for reusing frequently used configuration for inspecting content, images, and storage. See https://docs.cloud.google.com/sensitive-data-protection/docs/creating-templates to learn more.

```sql
INSERT INTO google.dlp.inspect_templates (
data__inspectTemplate,
data__locationId,
data__templateId,
organizations_id,
locations_id
)
SELECT 
'{{ inspectTemplate }}',
'{{ locationId }}',
'{{ templateId }}',
'{{ organizations_id }}',
'{{ locations_id }}'
RETURNING
name,
allowLimitedAvailabilityInfoTypes,
createTime,
description,
displayName,
inspectConfig,
updateTime
;
```
</TabItem>
<TabItem value="projects_locations_inspect_templates_create">

Creates an InspectTemplate for reusing frequently used configuration for inspecting content, images, and storage. See https://docs.cloud.google.com/sensitive-data-protection/docs/creating-templates to learn more.

```sql
INSERT INTO google.dlp.inspect_templates (
data__inspectTemplate,
data__locationId,
data__templateId,
locations_id,
projectsId
)
SELECT 
'{{ inspectTemplate }}',
'{{ locationId }}',
'{{ templateId }}',
'{{ locations_id }}',
'{{ projectsId }}'
RETURNING
name,
allowLimitedAvailabilityInfoTypes,
createTime,
description,
displayName,
inspectConfig,
updateTime
;
```
</TabItem>
<TabItem value="organizations_inspect_templates_create">

Creates an InspectTemplate for reusing frequently used configuration for inspecting content, images, and storage. See https://docs.cloud.google.com/sensitive-data-protection/docs/creating-templates to learn more.

```sql
INSERT INTO google.dlp.inspect_templates (
data__inspectTemplate,
data__locationId,
data__templateId,
organizations_id
)
SELECT 
'{{ inspectTemplate }}',
'{{ locationId }}',
'{{ templateId }}',
'{{ organizations_id }}'
RETURNING
name,
allowLimitedAvailabilityInfoTypes,
createTime,
description,
displayName,
inspectConfig,
updateTime
;
```
</TabItem>
<TabItem value="projects_inspect_templates_create">

Creates an InspectTemplate for reusing frequently used configuration for inspecting content, images, and storage. See https://docs.cloud.google.com/sensitive-data-protection/docs/creating-templates to learn more.

```sql
INSERT INTO google.dlp.inspect_templates (
data__inspectTemplate,
data__locationId,
data__templateId,
projectsId
)
SELECT 
'{{ inspectTemplate }}',
'{{ locationId }}',
'{{ templateId }}',
'{{ projectsId }}'
RETURNING
name,
allowLimitedAvailabilityInfoTypes,
createTime,
description,
displayName,
inspectConfig,
updateTime
;
```
</TabItem>
<TabItem value="manifest">

<CodeBlock language="yaml">{`# Description fields are for documentation purposes
- name: inspect_templates
  props:
    - name: organizations_id
      value: "{{ organizations_id }}"
      description: Required parameter for the inspect_templates resource.
    - name: locations_id
      value: "{{ locations_id }}"
      description: Required parameter for the inspect_templates resource.
    - name: projectsId
      value: "{{ projectsId }}"
      description: Required parameter for the inspect_templates resource.
    - name: inspectTemplate
      description: |
        Required. The InspectTemplate to create.
      value:
        allowLimitedAvailabilityInfoTypes: {{ allowLimitedAvailabilityInfoTypes }}
        createTime: "{{ createTime }}"
        description: "{{ description }}"
        displayName: "{{ displayName }}"
        inspectConfig:
          contentOptions:
            - "{{ contentOptions }}"
          customInfoTypes:
            - detectionRules: "{{ detectionRules }}"
              dictionary:
                cloudStoragePath:
                  path: "{{ path }}"
                wordList:
                  words: "{{ words }}"
              exclusionType: "{{ exclusionType }}"
              fileLabelInfoType:
                googleDriveLabel:
                  labelFieldsToMatch: "{{ labelFieldsToMatch }}"
                  labelId: "{{ labelId }}"
                sensitivityLabel:
                  guid: "{{ guid }}"
              infoType:
                name: "{{ name }}"
                sensitivityScore:
                  score: "{{ score }}"
                version: "{{ version }}"
              likelihood: "{{ likelihood }}"
              metadataKeyValueExpression:
                keyRegex: "{{ keyRegex }}"
                valueRegex: "{{ valueRegex }}"
              regex:
                groupIndexes:
                  - {{ groupIndexes }}
                pattern: "{{ pattern }}"
              sensitivityScore:
                score: "{{ score }}"
              storedType:
                createTime: "{{ createTime }}"
                name: "{{ name }}"
              surrogateType: "{{ surrogateType }}"
          excludeInfoTypes: {{ excludeInfoTypes }}
          includeQuote: {{ includeQuote }}
          infoTypes:
            - name: "{{ name }}"
              sensitivityScore:
                score: "{{ score }}"
              version: "{{ version }}"
          limits:
            maxFindingsPerInfoType:
              - infoType:
                  name: "{{ name }}"
                  sensitivityScore: "{{ sensitivityScore }}"
                  version: "{{ version }}"
                maxFindings: {{ maxFindings }}
            maxFindingsPerItem: {{ maxFindingsPerItem }}
            maxFindingsPerRequest: {{ maxFindingsPerRequest }}
          minLikelihood: "{{ minLikelihood }}"
          minLikelihoodPerInfoType:
            - infoType:
                name: "{{ name }}"
                sensitivityScore:
                  score: "{{ score }}"
                version: "{{ version }}"
              minLikelihood: "{{ minLikelihood }}"
          ruleSet:
            - infoTypes: "{{ infoTypes }}"
              rules: "{{ rules }}"
        name: "{{ name }}"
        updateTime: "{{ updateTime }}"
    - name: locationId
      value: "{{ locationId }}"
      description: |
        Deprecated. This field has no effect.
    - name: templateId
      value: "{{ templateId }}"
      description: |
        The template id can contain uppercase and lowercase letters, numbers, and hyphens; that is, it must match the regular expression: \`[a-zA-Zd-_]+\`. The maximum length is 100 characters. Can be empty to allow the system to generate one.
`}</CodeBlock>

</TabItem>
</Tabs>


## `UPDATE` examples

<Tabs
    defaultValue="organizations_locations_inspect_templates_patch"
    values={[
        { label: 'organizations_locations_inspect_templates_patch', value: 'organizations_locations_inspect_templates_patch' },
        { label: 'projects_locations_inspect_templates_patch', value: 'projects_locations_inspect_templates_patch' },
        { label: 'organizations_inspect_templates_patch', value: 'organizations_inspect_templates_patch' },
        { label: 'projects_inspect_templates_patch', value: 'projects_inspect_templates_patch' }
    ]}
>
<TabItem value="organizations_locations_inspect_templates_patch">

Updates the InspectTemplate. See https://docs.cloud.google.com/sensitive-data-protection/docs/creating-templates to learn more.

```sql
UPDATE google.dlp.inspect_templates
SET 
data__inspectTemplate = '{{ inspectTemplate }}',
data__updateMask = '{{ updateMask }}'
WHERE 
organizations_id = '{{ organizations_id }}' --required
AND locations_id = '{{ locations_id }}' --required
AND inspect_templates_id = '{{ inspect_templates_id }}' --required
RETURNING
name,
allowLimitedAvailabilityInfoTypes,
createTime,
description,
displayName,
inspectConfig,
updateTime;
```
</TabItem>
<TabItem value="projects_locations_inspect_templates_patch">

Updates the InspectTemplate. See https://docs.cloud.google.com/sensitive-data-protection/docs/creating-templates to learn more.

```sql
UPDATE google.dlp.inspect_templates
SET 
data__inspectTemplate = '{{ inspectTemplate }}',
data__updateMask = '{{ updateMask }}'
WHERE 
locations_id = '{{ locations_id }}' --required
AND inspect_templates_id = '{{ inspect_templates_id }}' --required
AND projectsId = '{{ projectsId }}' --required
RETURNING
name,
allowLimitedAvailabilityInfoTypes,
createTime,
description,
displayName,
inspectConfig,
updateTime;
```
</TabItem>
<TabItem value="organizations_inspect_templates_patch">

Updates the InspectTemplate. See https://docs.cloud.google.com/sensitive-data-protection/docs/creating-templates to learn more.

```sql
UPDATE google.dlp.inspect_templates
SET 
data__inspectTemplate = '{{ inspectTemplate }}',
data__updateMask = '{{ updateMask }}'
WHERE 
organizations_id = '{{ organizations_id }}' --required
AND inspect_templates_id = '{{ inspect_templates_id }}' --required
RETURNING
name,
allowLimitedAvailabilityInfoTypes,
createTime,
description,
displayName,
inspectConfig,
updateTime;
```
</TabItem>
<TabItem value="projects_inspect_templates_patch">

Updates the InspectTemplate. See https://docs.cloud.google.com/sensitive-data-protection/docs/creating-templates to learn more.

```sql
UPDATE google.dlp.inspect_templates
SET 
data__inspectTemplate = '{{ inspectTemplate }}',
data__updateMask = '{{ updateMask }}'
WHERE 
inspect_templates_id = '{{ inspect_templates_id }}' --required
AND projectsId = '{{ projectsId }}' --required
RETURNING
name,
allowLimitedAvailabilityInfoTypes,
createTime,
description,
displayName,
inspectConfig,
updateTime;
```
</TabItem>
</Tabs>


## `DELETE` examples

<Tabs
    defaultValue="organizations_locations_inspect_templates_delete"
    values={[
        { label: 'organizations_locations_inspect_templates_delete', value: 'organizations_locations_inspect_templates_delete' },
        { label: 'projects_locations_inspect_templates_delete', value: 'projects_locations_inspect_templates_delete' },
        { label: 'organizations_inspect_templates_delete', value: 'organizations_inspect_templates_delete' },
        { label: 'projects_inspect_templates_delete', value: 'projects_inspect_templates_delete' }
    ]}
>
<TabItem value="organizations_locations_inspect_templates_delete">

Deletes an InspectTemplate. See https://docs.cloud.google.com/sensitive-data-protection/docs/creating-templates to learn more.

```sql
DELETE FROM google.dlp.inspect_templates
WHERE organizations_id = '{{ organizations_id }}' --required
AND locations_id = '{{ locations_id }}' --required
AND inspect_templates_id = '{{ inspect_templates_id }}' --required
;
```
</TabItem>
<TabItem value="projects_locations_inspect_templates_delete">

Deletes an InspectTemplate. See https://docs.cloud.google.com/sensitive-data-protection/docs/creating-templates to learn more.

```sql
DELETE FROM google.dlp.inspect_templates
WHERE locations_id = '{{ locations_id }}' --required
AND inspect_templates_id = '{{ inspect_templates_id }}' --required
AND projectsId = '{{ projectsId }}' --required
;
```
</TabItem>
<TabItem value="organizations_inspect_templates_delete">

Deletes an InspectTemplate. See https://docs.cloud.google.com/sensitive-data-protection/docs/creating-templates to learn more.

```sql
DELETE FROM google.dlp.inspect_templates
WHERE organizations_id = '{{ organizations_id }}' --required
AND inspect_templates_id = '{{ inspect_templates_id }}' --required
;
```
</TabItem>
<TabItem value="projects_inspect_templates_delete">

Deletes an InspectTemplate. See https://docs.cloud.google.com/sensitive-data-protection/docs/creating-templates to learn more.

```sql
DELETE FROM google.dlp.inspect_templates
WHERE inspect_templates_id = '{{ inspect_templates_id }}' --required
AND projectsId = '{{ projectsId }}' --required
;
```
</TabItem>
</Tabs>
