--- 
title: deidentify_templates
hide_title: false
hide_table_of_contents: false
keywords:
  - deidentify_templates
  - dlp
  - google
  - infrastructure-as-code
  - configuration-as-data
  - cloud inventory
description: "Query, deploy and manage the deidentify_templates resource in the google dlp service using SQL"
custom_edit_url: null
image: /img/stackql-google-provider-featured-image.png
---

import CopyableCode from '@site/src/components/CopyableCode/CopyableCode';
import CodeBlock from '@theme/CodeBlock';
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

Creates, updates, deletes, gets or lists a <code>deidentify_templates</code> resource.

## Overview
<table><tbody>
<tr><td><b>Name</b></td><td><CopyableCode code="deidentify_templates" /></td></tr>
<tr><td><b>Type</b></td><td>Resource</td></tr>
<tr><td><b>Id</b></td><td><CopyableCode code="google.dlp.deidentify_templates" /></td></tr>
</tbody></table>

## Fields

The following fields are returned by `SELECT` queries:

<Tabs
    defaultValue="organizations_locations_deidentify_templates_get"
    values={[
        { label: 'organizations_locations_deidentify_templates_get', value: 'organizations_locations_deidentify_templates_get' },
        { label: 'projects_locations_deidentify_templates_get', value: 'projects_locations_deidentify_templates_get' },
        { label: 'organizations_deidentify_templates_get', value: 'organizations_deidentify_templates_get' },
        { label: 'organizations_locations_deidentify_templates_list', value: 'organizations_locations_deidentify_templates_list' },
        { label: 'projects_deidentify_templates_get', value: 'projects_deidentify_templates_get' },
        { label: 'projects_locations_deidentify_templates_list', value: 'projects_locations_deidentify_templates_list' },
        { label: 'organizations_deidentify_templates_list', value: 'organizations_deidentify_templates_list' },
        { label: 'projects_deidentify_templates_list', value: 'projects_deidentify_templates_list' }
    ]}
>
<TabItem value="organizations_locations_deidentify_templates_get">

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
    <td>Output only. The template name. The template will have one of the following formats: `projects/PROJECT_ID/deidentifyTemplates/TEMPLATE_ID` OR `organizations/ORGANIZATION_ID/deidentifyTemplates/TEMPLATE_ID`</td>
</tr>
<tr>
    <td><CopyableCode code="createTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. The creation timestamp of an inspectTemplate.</td>
</tr>
<tr>
    <td><CopyableCode code="deidentifyConfig" /></td>
    <td><code>object</code></td>
    <td>The core content of the template. (id: GooglePrivacyDlpV2DeidentifyConfig)</td>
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
    <td><CopyableCode code="updateTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. The last update timestamp of an inspectTemplate.</td>
</tr>
</tbody>
</table>
</TabItem>
<TabItem value="projects_locations_deidentify_templates_get">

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
    <td>Output only. The template name. The template will have one of the following formats: `projects/PROJECT_ID/deidentifyTemplates/TEMPLATE_ID` OR `organizations/ORGANIZATION_ID/deidentifyTemplates/TEMPLATE_ID`</td>
</tr>
<tr>
    <td><CopyableCode code="createTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. The creation timestamp of an inspectTemplate.</td>
</tr>
<tr>
    <td><CopyableCode code="deidentifyConfig" /></td>
    <td><code>object</code></td>
    <td>The core content of the template. (id: GooglePrivacyDlpV2DeidentifyConfig)</td>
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
    <td><CopyableCode code="updateTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. The last update timestamp of an inspectTemplate.</td>
</tr>
</tbody>
</table>
</TabItem>
<TabItem value="organizations_deidentify_templates_get">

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
    <td>Output only. The template name. The template will have one of the following formats: `projects/PROJECT_ID/deidentifyTemplates/TEMPLATE_ID` OR `organizations/ORGANIZATION_ID/deidentifyTemplates/TEMPLATE_ID`</td>
</tr>
<tr>
    <td><CopyableCode code="createTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. The creation timestamp of an inspectTemplate.</td>
</tr>
<tr>
    <td><CopyableCode code="deidentifyConfig" /></td>
    <td><code>object</code></td>
    <td>The core content of the template. (id: GooglePrivacyDlpV2DeidentifyConfig)</td>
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
    <td><CopyableCode code="updateTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. The last update timestamp of an inspectTemplate.</td>
</tr>
</tbody>
</table>
</TabItem>
<TabItem value="organizations_locations_deidentify_templates_list">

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
    <td>Output only. The template name. The template will have one of the following formats: `projects/PROJECT_ID/deidentifyTemplates/TEMPLATE_ID` OR `organizations/ORGANIZATION_ID/deidentifyTemplates/TEMPLATE_ID`</td>
</tr>
<tr>
    <td><CopyableCode code="createTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. The creation timestamp of an inspectTemplate.</td>
</tr>
<tr>
    <td><CopyableCode code="deidentifyConfig" /></td>
    <td><code>object</code></td>
    <td>The core content of the template. (id: GooglePrivacyDlpV2DeidentifyConfig)</td>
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
    <td><CopyableCode code="updateTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. The last update timestamp of an inspectTemplate.</td>
</tr>
</tbody>
</table>
</TabItem>
<TabItem value="projects_deidentify_templates_get">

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
    <td>Output only. The template name. The template will have one of the following formats: `projects/PROJECT_ID/deidentifyTemplates/TEMPLATE_ID` OR `organizations/ORGANIZATION_ID/deidentifyTemplates/TEMPLATE_ID`</td>
</tr>
<tr>
    <td><CopyableCode code="createTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. The creation timestamp of an inspectTemplate.</td>
</tr>
<tr>
    <td><CopyableCode code="deidentifyConfig" /></td>
    <td><code>object</code></td>
    <td>The core content of the template. (id: GooglePrivacyDlpV2DeidentifyConfig)</td>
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
    <td><CopyableCode code="updateTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. The last update timestamp of an inspectTemplate.</td>
</tr>
</tbody>
</table>
</TabItem>
<TabItem value="projects_locations_deidentify_templates_list">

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
    <td>Output only. The template name. The template will have one of the following formats: `projects/PROJECT_ID/deidentifyTemplates/TEMPLATE_ID` OR `organizations/ORGANIZATION_ID/deidentifyTemplates/TEMPLATE_ID`</td>
</tr>
<tr>
    <td><CopyableCode code="createTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. The creation timestamp of an inspectTemplate.</td>
</tr>
<tr>
    <td><CopyableCode code="deidentifyConfig" /></td>
    <td><code>object</code></td>
    <td>The core content of the template. (id: GooglePrivacyDlpV2DeidentifyConfig)</td>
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
    <td><CopyableCode code="updateTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. The last update timestamp of an inspectTemplate.</td>
</tr>
</tbody>
</table>
</TabItem>
<TabItem value="organizations_deidentify_templates_list">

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
    <td>Output only. The template name. The template will have one of the following formats: `projects/PROJECT_ID/deidentifyTemplates/TEMPLATE_ID` OR `organizations/ORGANIZATION_ID/deidentifyTemplates/TEMPLATE_ID`</td>
</tr>
<tr>
    <td><CopyableCode code="createTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. The creation timestamp of an inspectTemplate.</td>
</tr>
<tr>
    <td><CopyableCode code="deidentifyConfig" /></td>
    <td><code>object</code></td>
    <td>The core content of the template. (id: GooglePrivacyDlpV2DeidentifyConfig)</td>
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
    <td><CopyableCode code="updateTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. The last update timestamp of an inspectTemplate.</td>
</tr>
</tbody>
</table>
</TabItem>
<TabItem value="projects_deidentify_templates_list">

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
    <td>Output only. The template name. The template will have one of the following formats: `projects/PROJECT_ID/deidentifyTemplates/TEMPLATE_ID` OR `organizations/ORGANIZATION_ID/deidentifyTemplates/TEMPLATE_ID`</td>
</tr>
<tr>
    <td><CopyableCode code="createTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. The creation timestamp of an inspectTemplate.</td>
</tr>
<tr>
    <td><CopyableCode code="deidentifyConfig" /></td>
    <td><code>object</code></td>
    <td>The core content of the template. (id: GooglePrivacyDlpV2DeidentifyConfig)</td>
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
    <td><a href="#organizations_locations_deidentify_templates_get"><CopyableCode code="organizations_locations_deidentify_templates_get" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-organizations_id"><code>organizations_id</code></a>, <a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-deidentify_templates_id"><code>deidentify_templates_id</code></a></td>
    <td></td>
    <td>Gets a DeidentifyTemplate. See https://docs.cloud.google.com/sensitive-data-protection/docs/creating-templates-deid to learn more.</td>
</tr>
<tr>
    <td><a href="#projects_locations_deidentify_templates_get"><CopyableCode code="projects_locations_deidentify_templates_get" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-deidentify_templates_id"><code>deidentify_templates_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>Gets a DeidentifyTemplate. See https://docs.cloud.google.com/sensitive-data-protection/docs/creating-templates-deid to learn more.</td>
</tr>
<tr>
    <td><a href="#organizations_deidentify_templates_get"><CopyableCode code="organizations_deidentify_templates_get" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-organizations_id"><code>organizations_id</code></a>, <a href="#parameter-deidentify_templates_id"><code>deidentify_templates_id</code></a></td>
    <td></td>
    <td>Gets a DeidentifyTemplate. See https://docs.cloud.google.com/sensitive-data-protection/docs/creating-templates-deid to learn more.</td>
</tr>
<tr>
    <td><a href="#organizations_locations_deidentify_templates_list"><CopyableCode code="organizations_locations_deidentify_templates_list" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-organizations_id"><code>organizations_id</code></a>, <a href="#parameter-locations_id"><code>locations_id</code></a></td>
    <td><a href="#parameter-location_id"><code>location_id</code></a>, <a href="#parameter-order_by"><code>order_by</code></a>, <a href="#parameter-page_size"><code>page_size</code></a>, <a href="#parameter-page_token"><code>page_token</code></a></td>
    <td>Lists DeidentifyTemplates. See https://docs.cloud.google.com/sensitive-data-protection/docs/creating-templates-deid to learn more.</td>
</tr>
<tr>
    <td><a href="#projects_deidentify_templates_get"><CopyableCode code="projects_deidentify_templates_get" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-deidentify_templates_id"><code>deidentify_templates_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>Gets a DeidentifyTemplate. See https://docs.cloud.google.com/sensitive-data-protection/docs/creating-templates-deid to learn more.</td>
</tr>
<tr>
    <td><a href="#projects_locations_deidentify_templates_list"><CopyableCode code="projects_locations_deidentify_templates_list" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-location_id"><code>location_id</code></a>, <a href="#parameter-order_by"><code>order_by</code></a>, <a href="#parameter-page_size"><code>page_size</code></a>, <a href="#parameter-page_token"><code>page_token</code></a></td>
    <td>Lists DeidentifyTemplates. See https://docs.cloud.google.com/sensitive-data-protection/docs/creating-templates-deid to learn more.</td>
</tr>
<tr>
    <td><a href="#organizations_deidentify_templates_list"><CopyableCode code="organizations_deidentify_templates_list" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-organizations_id"><code>organizations_id</code></a></td>
    <td><a href="#parameter-location_id"><code>location_id</code></a>, <a href="#parameter-order_by"><code>order_by</code></a>, <a href="#parameter-page_size"><code>page_size</code></a>, <a href="#parameter-page_token"><code>page_token</code></a></td>
    <td>Lists DeidentifyTemplates. See https://docs.cloud.google.com/sensitive-data-protection/docs/creating-templates-deid to learn more.</td>
</tr>
<tr>
    <td><a href="#projects_deidentify_templates_list"><CopyableCode code="projects_deidentify_templates_list" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-location_id"><code>location_id</code></a>, <a href="#parameter-order_by"><code>order_by</code></a>, <a href="#parameter-page_size"><code>page_size</code></a>, <a href="#parameter-page_token"><code>page_token</code></a></td>
    <td>Lists DeidentifyTemplates. See https://docs.cloud.google.com/sensitive-data-protection/docs/creating-templates-deid to learn more.</td>
</tr>
<tr>
    <td><a href="#organizations_locations_deidentify_templates_create"><CopyableCode code="organizations_locations_deidentify_templates_create" /></a></td>
    <td><CopyableCode code="insert" /></td>
    <td><a href="#parameter-organizations_id"><code>organizations_id</code></a>, <a href="#parameter-locations_id"><code>locations_id</code></a></td>
    <td></td>
    <td>Creates a DeidentifyTemplate for reusing frequently used configuration for de-identifying content, images, and storage. See https://docs.cloud.google.com/sensitive-data-protection/docs/creating-templates-deid to learn more.</td>
</tr>
<tr>
    <td><a href="#projects_locations_deidentify_templates_create"><CopyableCode code="projects_locations_deidentify_templates_create" /></a></td>
    <td><CopyableCode code="insert" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>Creates a DeidentifyTemplate for reusing frequently used configuration for de-identifying content, images, and storage. See https://docs.cloud.google.com/sensitive-data-protection/docs/creating-templates-deid to learn more.</td>
</tr>
<tr>
    <td><a href="#organizations_deidentify_templates_create"><CopyableCode code="organizations_deidentify_templates_create" /></a></td>
    <td><CopyableCode code="insert" /></td>
    <td><a href="#parameter-organizations_id"><code>organizations_id</code></a></td>
    <td></td>
    <td>Creates a DeidentifyTemplate for reusing frequently used configuration for de-identifying content, images, and storage. See https://docs.cloud.google.com/sensitive-data-protection/docs/creating-templates-deid to learn more.</td>
</tr>
<tr>
    <td><a href="#projects_deidentify_templates_create"><CopyableCode code="projects_deidentify_templates_create" /></a></td>
    <td><CopyableCode code="insert" /></td>
    <td><a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>Creates a DeidentifyTemplate for reusing frequently used configuration for de-identifying content, images, and storage. See https://docs.cloud.google.com/sensitive-data-protection/docs/creating-templates-deid to learn more.</td>
</tr>
<tr>
    <td><a href="#organizations_locations_deidentify_templates_patch"><CopyableCode code="organizations_locations_deidentify_templates_patch" /></a></td>
    <td><CopyableCode code="update" /></td>
    <td><a href="#parameter-organizations_id"><code>organizations_id</code></a>, <a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-deidentify_templates_id"><code>deidentify_templates_id</code></a></td>
    <td></td>
    <td>Updates the DeidentifyTemplate. See https://docs.cloud.google.com/sensitive-data-protection/docs/creating-templates-deid to learn more.</td>
</tr>
<tr>
    <td><a href="#projects_locations_deidentify_templates_patch"><CopyableCode code="projects_locations_deidentify_templates_patch" /></a></td>
    <td><CopyableCode code="update" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-deidentify_templates_id"><code>deidentify_templates_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>Updates the DeidentifyTemplate. See https://docs.cloud.google.com/sensitive-data-protection/docs/creating-templates-deid to learn more.</td>
</tr>
<tr>
    <td><a href="#organizations_deidentify_templates_patch"><CopyableCode code="organizations_deidentify_templates_patch" /></a></td>
    <td><CopyableCode code="update" /></td>
    <td><a href="#parameter-organizations_id"><code>organizations_id</code></a>, <a href="#parameter-deidentify_templates_id"><code>deidentify_templates_id</code></a></td>
    <td></td>
    <td>Updates the DeidentifyTemplate. See https://docs.cloud.google.com/sensitive-data-protection/docs/creating-templates-deid to learn more.</td>
</tr>
<tr>
    <td><a href="#projects_deidentify_templates_patch"><CopyableCode code="projects_deidentify_templates_patch" /></a></td>
    <td><CopyableCode code="update" /></td>
    <td><a href="#parameter-deidentify_templates_id"><code>deidentify_templates_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>Updates the DeidentifyTemplate. See https://docs.cloud.google.com/sensitive-data-protection/docs/creating-templates-deid to learn more.</td>
</tr>
<tr>
    <td><a href="#organizations_locations_deidentify_templates_delete"><CopyableCode code="organizations_locations_deidentify_templates_delete" /></a></td>
    <td><CopyableCode code="delete" /></td>
    <td><a href="#parameter-organizations_id"><code>organizations_id</code></a>, <a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-deidentify_templates_id"><code>deidentify_templates_id</code></a></td>
    <td></td>
    <td>Deletes a DeidentifyTemplate. See https://docs.cloud.google.com/sensitive-data-protection/docs/creating-templates-deid to learn more.</td>
</tr>
<tr>
    <td><a href="#projects_locations_deidentify_templates_delete"><CopyableCode code="projects_locations_deidentify_templates_delete" /></a></td>
    <td><CopyableCode code="delete" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-deidentify_templates_id"><code>deidentify_templates_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>Deletes a DeidentifyTemplate. See https://docs.cloud.google.com/sensitive-data-protection/docs/creating-templates-deid to learn more.</td>
</tr>
<tr>
    <td><a href="#organizations_deidentify_templates_delete"><CopyableCode code="organizations_deidentify_templates_delete" /></a></td>
    <td><CopyableCode code="delete" /></td>
    <td><a href="#parameter-organizations_id"><code>organizations_id</code></a>, <a href="#parameter-deidentify_templates_id"><code>deidentify_templates_id</code></a></td>
    <td></td>
    <td>Deletes a DeidentifyTemplate. See https://docs.cloud.google.com/sensitive-data-protection/docs/creating-templates-deid to learn more.</td>
</tr>
<tr>
    <td><a href="#projects_deidentify_templates_delete"><CopyableCode code="projects_deidentify_templates_delete" /></a></td>
    <td><CopyableCode code="delete" /></td>
    <td><a href="#parameter-deidentify_templates_id"><code>deidentify_templates_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>Deletes a DeidentifyTemplate. See https://docs.cloud.google.com/sensitive-data-protection/docs/creating-templates-deid to learn more.</td>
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
<tr id="parameter-deidentify_templates_id">
    <td><CopyableCode code="deidentify_templates_id" /></td>
    <td><code>string</code></td>
    <td> (wire: deidentifyTemplatesId)</td>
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
    defaultValue="organizations_locations_deidentify_templates_get"
    values={[
        { label: 'organizations_locations_deidentify_templates_get', value: 'organizations_locations_deidentify_templates_get' },
        { label: 'projects_locations_deidentify_templates_get', value: 'projects_locations_deidentify_templates_get' },
        { label: 'organizations_deidentify_templates_get', value: 'organizations_deidentify_templates_get' },
        { label: 'organizations_locations_deidentify_templates_list', value: 'organizations_locations_deidentify_templates_list' },
        { label: 'projects_deidentify_templates_get', value: 'projects_deidentify_templates_get' },
        { label: 'projects_locations_deidentify_templates_list', value: 'projects_locations_deidentify_templates_list' },
        { label: 'organizations_deidentify_templates_list', value: 'organizations_deidentify_templates_list' },
        { label: 'projects_deidentify_templates_list', value: 'projects_deidentify_templates_list' }
    ]}
>
<TabItem value="organizations_locations_deidentify_templates_get">

Gets a DeidentifyTemplate. See https://docs.cloud.google.com/sensitive-data-protection/docs/creating-templates-deid to learn more.

```sql
SELECT
name,
createTime,
deidentifyConfig,
description,
displayName,
updateTime
FROM google.dlp.deidentify_templates
WHERE organizations_id = '{{ organizations_id }}' -- required
AND locations_id = '{{ locations_id }}' -- required
AND deidentify_templates_id = '{{ deidentify_templates_id }}' -- required
;
```
</TabItem>
<TabItem value="projects_locations_deidentify_templates_get">

Gets a DeidentifyTemplate. See https://docs.cloud.google.com/sensitive-data-protection/docs/creating-templates-deid to learn more.

```sql
SELECT
name,
createTime,
deidentifyConfig,
description,
displayName,
updateTime
FROM google.dlp.deidentify_templates
WHERE locations_id = '{{ locations_id }}' -- required
AND deidentify_templates_id = '{{ deidentify_templates_id }}' -- required
AND projectsId = '{{ projectsId }}' -- required
;
```
</TabItem>
<TabItem value="organizations_deidentify_templates_get">

Gets a DeidentifyTemplate. See https://docs.cloud.google.com/sensitive-data-protection/docs/creating-templates-deid to learn more.

```sql
SELECT
name,
createTime,
deidentifyConfig,
description,
displayName,
updateTime
FROM google.dlp.deidentify_templates
WHERE organizations_id = '{{ organizations_id }}' -- required
AND deidentify_templates_id = '{{ deidentify_templates_id }}' -- required
;
```
</TabItem>
<TabItem value="organizations_locations_deidentify_templates_list">

Lists DeidentifyTemplates. See https://docs.cloud.google.com/sensitive-data-protection/docs/creating-templates-deid to learn more.

```sql
SELECT
name,
createTime,
deidentifyConfig,
description,
displayName,
updateTime
FROM google.dlp.deidentify_templates
WHERE organizations_id = '{{ organizations_id }}' -- required
AND locations_id = '{{ locations_id }}' -- required
AND location_id = '{{ location_id }}'
AND order_by = '{{ order_by }}'
AND page_size = '{{ page_size }}'
AND page_token = '{{ page_token }}'
;
```
</TabItem>
<TabItem value="projects_deidentify_templates_get">

Gets a DeidentifyTemplate. See https://docs.cloud.google.com/sensitive-data-protection/docs/creating-templates-deid to learn more.

```sql
SELECT
name,
createTime,
deidentifyConfig,
description,
displayName,
updateTime
FROM google.dlp.deidentify_templates
WHERE deidentify_templates_id = '{{ deidentify_templates_id }}' -- required
AND projectsId = '{{ projectsId }}' -- required
;
```
</TabItem>
<TabItem value="projects_locations_deidentify_templates_list">

Lists DeidentifyTemplates. See https://docs.cloud.google.com/sensitive-data-protection/docs/creating-templates-deid to learn more.

```sql
SELECT
name,
createTime,
deidentifyConfig,
description,
displayName,
updateTime
FROM google.dlp.deidentify_templates
WHERE locations_id = '{{ locations_id }}' -- required
AND projectsId = '{{ projectsId }}' -- required
AND location_id = '{{ location_id }}'
AND order_by = '{{ order_by }}'
AND page_size = '{{ page_size }}'
AND page_token = '{{ page_token }}'
;
```
</TabItem>
<TabItem value="organizations_deidentify_templates_list">

Lists DeidentifyTemplates. See https://docs.cloud.google.com/sensitive-data-protection/docs/creating-templates-deid to learn more.

```sql
SELECT
name,
createTime,
deidentifyConfig,
description,
displayName,
updateTime
FROM google.dlp.deidentify_templates
WHERE organizations_id = '{{ organizations_id }}' -- required
AND location_id = '{{ location_id }}'
AND order_by = '{{ order_by }}'
AND page_size = '{{ page_size }}'
AND page_token = '{{ page_token }}'
;
```
</TabItem>
<TabItem value="projects_deidentify_templates_list">

Lists DeidentifyTemplates. See https://docs.cloud.google.com/sensitive-data-protection/docs/creating-templates-deid to learn more.

```sql
SELECT
name,
createTime,
deidentifyConfig,
description,
displayName,
updateTime
FROM google.dlp.deidentify_templates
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
    defaultValue="organizations_locations_deidentify_templates_create"
    values={[
        { label: 'organizations_locations_deidentify_templates_create', value: 'organizations_locations_deidentify_templates_create' },
        { label: 'projects_locations_deidentify_templates_create', value: 'projects_locations_deidentify_templates_create' },
        { label: 'organizations_deidentify_templates_create', value: 'organizations_deidentify_templates_create' },
        { label: 'projects_deidentify_templates_create', value: 'projects_deidentify_templates_create' },
        { label: 'Manifest', value: 'manifest' }
    ]}
>
<TabItem value="organizations_locations_deidentify_templates_create">

Creates a DeidentifyTemplate for reusing frequently used configuration for de-identifying content, images, and storage. See https://docs.cloud.google.com/sensitive-data-protection/docs/creating-templates-deid to learn more.

```sql
INSERT INTO google.dlp.deidentify_templates (
data__deidentifyTemplate,
data__locationId,
data__templateId,
organizations_id,
locations_id
)
SELECT 
'{{ deidentifyTemplate }}',
'{{ locationId }}',
'{{ templateId }}',
'{{ organizations_id }}',
'{{ locations_id }}'
RETURNING
name,
createTime,
deidentifyConfig,
description,
displayName,
updateTime
;
```
</TabItem>
<TabItem value="projects_locations_deidentify_templates_create">

Creates a DeidentifyTemplate for reusing frequently used configuration for de-identifying content, images, and storage. See https://docs.cloud.google.com/sensitive-data-protection/docs/creating-templates-deid to learn more.

```sql
INSERT INTO google.dlp.deidentify_templates (
data__deidentifyTemplate,
data__locationId,
data__templateId,
locations_id,
projectsId
)
SELECT 
'{{ deidentifyTemplate }}',
'{{ locationId }}',
'{{ templateId }}',
'{{ locations_id }}',
'{{ projectsId }}'
RETURNING
name,
createTime,
deidentifyConfig,
description,
displayName,
updateTime
;
```
</TabItem>
<TabItem value="organizations_deidentify_templates_create">

Creates a DeidentifyTemplate for reusing frequently used configuration for de-identifying content, images, and storage. See https://docs.cloud.google.com/sensitive-data-protection/docs/creating-templates-deid to learn more.

```sql
INSERT INTO google.dlp.deidentify_templates (
data__deidentifyTemplate,
data__locationId,
data__templateId,
organizations_id
)
SELECT 
'{{ deidentifyTemplate }}',
'{{ locationId }}',
'{{ templateId }}',
'{{ organizations_id }}'
RETURNING
name,
createTime,
deidentifyConfig,
description,
displayName,
updateTime
;
```
</TabItem>
<TabItem value="projects_deidentify_templates_create">

Creates a DeidentifyTemplate for reusing frequently used configuration for de-identifying content, images, and storage. See https://docs.cloud.google.com/sensitive-data-protection/docs/creating-templates-deid to learn more.

```sql
INSERT INTO google.dlp.deidentify_templates (
data__deidentifyTemplate,
data__locationId,
data__templateId,
projectsId
)
SELECT 
'{{ deidentifyTemplate }}',
'{{ locationId }}',
'{{ templateId }}',
'{{ projectsId }}'
RETURNING
name,
createTime,
deidentifyConfig,
description,
displayName,
updateTime
;
```
</TabItem>
<TabItem value="manifest">

<CodeBlock language="yaml">{`# Description fields are for documentation purposes
- name: deidentify_templates
  props:
    - name: organizations_id
      value: "{{ organizations_id }}"
      description: Required parameter for the deidentify_templates resource.
    - name: locations_id
      value: "{{ locations_id }}"
      description: Required parameter for the deidentify_templates resource.
    - name: projectsId
      value: "{{ projectsId }}"
      description: Required parameter for the deidentify_templates resource.
    - name: deidentifyTemplate
      description: |
        Required. The DeidentifyTemplate to create.
      value:
        createTime: "{{ createTime }}"
        deidentifyConfig:
          imageTransformations:
            transforms:
              - allInfoTypes: "{{ allInfoTypes }}"
                allText: "{{ allText }}"
                redactionColor:
                  blue: {{ blue }}
                  green: {{ green }}
                  red: {{ red }}
                selectedInfoTypes:
                  infoTypes: "{{ infoTypes }}"
          infoTypeTransformations:
            transformations:
              - infoTypes: "{{ infoTypes }}"
                primitiveTransformation:
                  bucketingConfig: "{{ bucketingConfig }}"
                  characterMaskConfig: "{{ characterMaskConfig }}"
                  cryptoDeterministicConfig: "{{ cryptoDeterministicConfig }}"
                  cryptoHashConfig: "{{ cryptoHashConfig }}"
                  cryptoReplaceFfxFpeConfig: "{{ cryptoReplaceFfxFpeConfig }}"
                  dateShiftConfig: "{{ dateShiftConfig }}"
                  fixedSizeBucketingConfig: "{{ fixedSizeBucketingConfig }}"
                  redactConfig: "{{ redactConfig }}"
                  replaceConfig: "{{ replaceConfig }}"
                  replaceDictionaryConfig: "{{ replaceDictionaryConfig }}"
                  replaceWithInfoTypeConfig: "{{ replaceWithInfoTypeConfig }}"
                  timePartConfig: "{{ timePartConfig }}"
          recordTransformations:
            fieldTransformations:
              - condition:
                  expressions: "{{ expressions }}"
                fields: "{{ fields }}"
                infoTypeTransformations:
                  transformations: "{{ transformations }}"
                primitiveTransformation:
                  bucketingConfig: "{{ bucketingConfig }}"
                  characterMaskConfig: "{{ characterMaskConfig }}"
                  cryptoDeterministicConfig: "{{ cryptoDeterministicConfig }}"
                  cryptoHashConfig: "{{ cryptoHashConfig }}"
                  cryptoReplaceFfxFpeConfig: "{{ cryptoReplaceFfxFpeConfig }}"
                  dateShiftConfig: "{{ dateShiftConfig }}"
                  fixedSizeBucketingConfig: "{{ fixedSizeBucketingConfig }}"
                  redactConfig: "{{ redactConfig }}"
                  replaceConfig: "{{ replaceConfig }}"
                  replaceDictionaryConfig: "{{ replaceDictionaryConfig }}"
                  replaceWithInfoTypeConfig: "{{ replaceWithInfoTypeConfig }}"
                  timePartConfig: "{{ timePartConfig }}"
            recordSuppressions:
              - condition:
                  expressions: "{{ expressions }}"
          transformationErrorHandling:
            leaveUntransformed: "{{ leaveUntransformed }}"
            throwError: "{{ throwError }}"
        description: "{{ description }}"
        displayName: "{{ displayName }}"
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
    defaultValue="organizations_locations_deidentify_templates_patch"
    values={[
        { label: 'organizations_locations_deidentify_templates_patch', value: 'organizations_locations_deidentify_templates_patch' },
        { label: 'projects_locations_deidentify_templates_patch', value: 'projects_locations_deidentify_templates_patch' },
        { label: 'organizations_deidentify_templates_patch', value: 'organizations_deidentify_templates_patch' },
        { label: 'projects_deidentify_templates_patch', value: 'projects_deidentify_templates_patch' }
    ]}
>
<TabItem value="organizations_locations_deidentify_templates_patch">

Updates the DeidentifyTemplate. See https://docs.cloud.google.com/sensitive-data-protection/docs/creating-templates-deid to learn more.

```sql
UPDATE google.dlp.deidentify_templates
SET 
data__deidentifyTemplate = '{{ deidentifyTemplate }}',
data__updateMask = '{{ updateMask }}'
WHERE 
organizations_id = '{{ organizations_id }}' --required
AND locations_id = '{{ locations_id }}' --required
AND deidentify_templates_id = '{{ deidentify_templates_id }}' --required
RETURNING
name,
createTime,
deidentifyConfig,
description,
displayName,
updateTime;
```
</TabItem>
<TabItem value="projects_locations_deidentify_templates_patch">

Updates the DeidentifyTemplate. See https://docs.cloud.google.com/sensitive-data-protection/docs/creating-templates-deid to learn more.

```sql
UPDATE google.dlp.deidentify_templates
SET 
data__deidentifyTemplate = '{{ deidentifyTemplate }}',
data__updateMask = '{{ updateMask }}'
WHERE 
locations_id = '{{ locations_id }}' --required
AND deidentify_templates_id = '{{ deidentify_templates_id }}' --required
AND projectsId = '{{ projectsId }}' --required
RETURNING
name,
createTime,
deidentifyConfig,
description,
displayName,
updateTime;
```
</TabItem>
<TabItem value="organizations_deidentify_templates_patch">

Updates the DeidentifyTemplate. See https://docs.cloud.google.com/sensitive-data-protection/docs/creating-templates-deid to learn more.

```sql
UPDATE google.dlp.deidentify_templates
SET 
data__deidentifyTemplate = '{{ deidentifyTemplate }}',
data__updateMask = '{{ updateMask }}'
WHERE 
organizations_id = '{{ organizations_id }}' --required
AND deidentify_templates_id = '{{ deidentify_templates_id }}' --required
RETURNING
name,
createTime,
deidentifyConfig,
description,
displayName,
updateTime;
```
</TabItem>
<TabItem value="projects_deidentify_templates_patch">

Updates the DeidentifyTemplate. See https://docs.cloud.google.com/sensitive-data-protection/docs/creating-templates-deid to learn more.

```sql
UPDATE google.dlp.deidentify_templates
SET 
data__deidentifyTemplate = '{{ deidentifyTemplate }}',
data__updateMask = '{{ updateMask }}'
WHERE 
deidentify_templates_id = '{{ deidentify_templates_id }}' --required
AND projectsId = '{{ projectsId }}' --required
RETURNING
name,
createTime,
deidentifyConfig,
description,
displayName,
updateTime;
```
</TabItem>
</Tabs>


## `DELETE` examples

<Tabs
    defaultValue="organizations_locations_deidentify_templates_delete"
    values={[
        { label: 'organizations_locations_deidentify_templates_delete', value: 'organizations_locations_deidentify_templates_delete' },
        { label: 'projects_locations_deidentify_templates_delete', value: 'projects_locations_deidentify_templates_delete' },
        { label: 'organizations_deidentify_templates_delete', value: 'organizations_deidentify_templates_delete' },
        { label: 'projects_deidentify_templates_delete', value: 'projects_deidentify_templates_delete' }
    ]}
>
<TabItem value="organizations_locations_deidentify_templates_delete">

Deletes a DeidentifyTemplate. See https://docs.cloud.google.com/sensitive-data-protection/docs/creating-templates-deid to learn more.

```sql
DELETE FROM google.dlp.deidentify_templates
WHERE organizations_id = '{{ organizations_id }}' --required
AND locations_id = '{{ locations_id }}' --required
AND deidentify_templates_id = '{{ deidentify_templates_id }}' --required
;
```
</TabItem>
<TabItem value="projects_locations_deidentify_templates_delete">

Deletes a DeidentifyTemplate. See https://docs.cloud.google.com/sensitive-data-protection/docs/creating-templates-deid to learn more.

```sql
DELETE FROM google.dlp.deidentify_templates
WHERE locations_id = '{{ locations_id }}' --required
AND deidentify_templates_id = '{{ deidentify_templates_id }}' --required
AND projectsId = '{{ projectsId }}' --required
;
```
</TabItem>
<TabItem value="organizations_deidentify_templates_delete">

Deletes a DeidentifyTemplate. See https://docs.cloud.google.com/sensitive-data-protection/docs/creating-templates-deid to learn more.

```sql
DELETE FROM google.dlp.deidentify_templates
WHERE organizations_id = '{{ organizations_id }}' --required
AND deidentify_templates_id = '{{ deidentify_templates_id }}' --required
;
```
</TabItem>
<TabItem value="projects_deidentify_templates_delete">

Deletes a DeidentifyTemplate. See https://docs.cloud.google.com/sensitive-data-protection/docs/creating-templates-deid to learn more.

```sql
DELETE FROM google.dlp.deidentify_templates
WHERE deidentify_templates_id = '{{ deidentify_templates_id }}' --required
AND projectsId = '{{ projectsId }}' --required
;
```
</TabItem>
</Tabs>
